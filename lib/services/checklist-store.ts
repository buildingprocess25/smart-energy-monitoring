import 'server-only'
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, rm, unlink, writeFile } from 'node:fs/promises'
import {
  DEFAULT_MASTER_LIST,
  MAX_PHOTO_BYTES,
  detectImageType,
  isChecklistId,
  isChecklistVisible,
  type MasterListSettings,
} from '@/lib/checklist'
import {
  getItemPhoto,
  isAttachmentId,
  driveCategoryFor,
  isItemPhotoSlot,
  normalizeStoredRecord,
  parseStoreChecklistInput,
  withItemPhoto,
  type Attachment,
  type ItemPhoto,
  type StoreChecklistPayload,
  type StoreChecklistRecord as ChecklistRecord,
} from '@/lib/checklist-equipment'
import type { AccessScope } from '@/lib/auth/access-rules'
import { file, isStoreConfigured, queued, readJson, StoreError, writeJson } from '@/lib/services/data-files'
import { getIotDeviceDataList, getStores } from '@/lib/services/store-service'
import { getEquipmentTypes } from '@/lib/services/equipment-catalog-service'
import { getDriveReadClient, getDriveWriteClient } from '@/lib/services/photo-storage'
import { DriveError } from '@/lib/photo-drive'
import type { CatalogType } from '@/lib/equipment-catalog'

export { isStoreConfigured, StoreError }

const CHECKLISTS_FILE = 'checklists.json'
const MASTER_FILE = 'checklist-master.json'
const PHOTOS_DIR = 'checklist-photos'
const EXTENSIONS = ['jpg', 'png', 'webp'] as const

export type ChecklistPhoto = Attachment | ItemPhoto

function isSlot(slotId: string): boolean {
  return isAttachmentId(slotId) || isItemPhotoSlot(slotId)
}

async function readStored(): Promise<ChecklistRecord[]> {
  const raw = await readJson<unknown[]>(CHECKLISTS_FILE, [])
  return raw.map(normalizeStoredRecord).filter((r): r is ChecklistRecord => r !== null)
}

export interface ChecklistLookupOption {
  stores: { code: string; name: string; branch: string; deviceId: string }[]
  devices: { id: string; name: string; storeCode: string }[]
  equipmentTypes: CatalogType[]
}

export async function readChecklists(): Promise<ChecklistRecord[]> {
  if (!isStoreConfigured()) return []
  const list = await readStored()
  return [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export async function getChecklist(id: string): Promise<ChecklistRecord | null> {
  if (!isChecklistId(id) || !isStoreConfigured()) return null
  const list = await readChecklists()
  return list.find((item) => item.id === id) ?? null
}

export async function getAllowedStoreCodes(scope: AccessScope): Promise<ReadonlySet<string>> {
  if (scope.kind !== 'devices') return new Set()
  const stores = await getStores().catch(() => [])
  return new Set(stores.map((s) => s.code.trim().toUpperCase()).filter(Boolean))
}

export async function readVisibleChecklists(scope: AccessScope): Promise<ChecklistRecord[]> {
  const [list, codes] = await Promise.all([readChecklists(), getAllowedStoreCodes(scope)])
  return list.filter((item) => isChecklistVisible(item, scope, codes))
}

export async function getVisibleChecklist(id: string, scope: AccessScope): Promise<ChecklistRecord | null> {
  const item = await getChecklist(id)
  if (!item) return null
  const codes = await getAllowedStoreCodes(scope)
  return isChecklistVisible(item, scope, codes) ? item : null
}

export async function saveChecklist(
  id: string | null,
  rawInput: unknown,
  userId: string
): Promise<{ ok: true; record: ChecklistRecord } | { ok: false; error: string; status: number }> {
  if (id !== null && !isChecklistId(id)) {
    return { ok: false, error: 'ID checklist tidak valid.', status: 400 }
  }
  return queued(async () => {
    const list = await readStored()
    const existing = id ? list.find((c) => c.id === id) : undefined
    if (id && !existing) {
      return { ok: false, error: 'Checklist tidak ditemukan.', status: 404 }
    }

    const parsed = parseStoreChecklistInput(rawInput, existing)
    if (!parsed.ok) return { ok: false, error: parsed.error, status: 400 }

    const now = new Date().toISOString()
    const record: ChecklistRecord = {
      ...parsed.value,
      id: existing?.id ?? randomUUID(),
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
      createdBy: existing?.createdBy ?? userId,
      updatedBy: userId,
    }

    const next = existing
      ? list.map((item) => (item.id === record.id ? record : item))
      : [record, ...list]
    await writeJson(CHECKLISTS_FILE, next)
    return { ok: true, record }
  })
}

export async function deleteChecklist(id: string): Promise<boolean> {
  if (!isChecklistId(id)) return false
  let removed: ChecklistRecord | undefined
  const done = await queued(async () => {
    const list = await readStored()
    removed = list.find((item) => item.id === id)
    if (!removed) return false
    await writeJson(
      CHECKLISTS_FILE,
      list.filter((item) => item.id !== id)
    )
    await rm(file(PHOTOS_DIR, id), { recursive: true, force: true }).catch(() => undefined)
    return true
  })
  if (done && removed) await removeDriveFiles(removed)
  return done
}

export async function readMasterList(): Promise<MasterListSettings> {
  if (!isStoreConfigured()) return { ...DEFAULT_MASTER_LIST, tolerances: { ...DEFAULT_MASTER_LIST.tolerances } }
  const saved = await readJson<MasterListSettings | null>(MASTER_FILE, null)
  if (!saved) return { ...DEFAULT_MASTER_LIST, tolerances: { ...DEFAULT_MASTER_LIST.tolerances } }
  return {
    equipmentTypes: saved.equipmentTypes?.length ? saved.equipmentTypes : [...DEFAULT_MASTER_LIST.equipmentTypes],
    locationTypes: saved.locationTypes?.length ? saved.locationTypes : [...DEFAULT_MASTER_LIST.locationTypes],
    officers: Array.isArray(saved.officers) ? saved.officers : [],
    photoCategories: Array.isArray(saved.photoCategories) ? saved.photoCategories : [...DEFAULT_MASTER_LIST.photoCategories],
    tolerances: { ...DEFAULT_MASTER_LIST.tolerances, ...(saved.tolerances ?? {}) },
  }
}

export async function saveMasterList(settings: MasterListSettings): Promise<MasterListSettings> {
  return queued(async () => {
    await writeJson(MASTER_FILE, settings)
    return settings
  })
}

async function removeOtherExtensions(checklistId: string, slotId: string, keepExt?: string) {
  for (const ext of EXTENSIONS) {
    if (ext === keepExt) continue
    await unlink(file(PHOTOS_DIR, checklistId, `${slotId}.${ext}`)).catch(() => undefined)
  }
}

function applyPhoto(
  target: ChecklistRecord,
  slotId: string,
  patch: (current: ChecklistPhoto) => Partial<ChecklistPhoto>
): { record: ChecklistRecord; photo: ChecklistPhoto } | null {
  if (isItemPhotoSlot(slotId)) {
    const current = getItemPhoto(target, slotId)
    if (!current) return null
    const equipment = withItemPhoto(target, slotId, patch(current) as Partial<ItemPhoto>)
    if (!equipment) return null
    const next = { ...target, equipment }
    return { record: next, photo: getItemPhoto(next, slotId)! }
  }
  const current = target.attachments.find((a) => a.id === slotId)
  if (!current) return null
  const updated: Attachment = { ...current, ...(patch(current) as Partial<Attachment>) }
  return {
    record: { ...target, attachments: target.attachments.map((a) => (a.id === slotId ? updated : a)) },
    photo: updated,
  }
}

function findPhoto(record: ChecklistRecord, slotId: string): ChecklistPhoto | null {
  return isItemPhotoSlot(slotId)
    ? getItemPhoto(record, slotId)
    : (record.attachments.find((a) => a.id === slotId) ?? null)
}

function driveRef(photo: ChecklistPhoto | null | undefined): { ref: string; sig: string } | null {
  return photo?.ref && photo?.sig ? { ref: photo.ref, sig: photo.sig } : null
}

function allDriveRefs(record: ChecklistRecord): { ref: string; sig: string }[] {
  const itemPhotos = record.equipment.flatMap((e) =>
    [e.install, e.removal].flatMap((f) => (f ? [...f.equipmentChecks, ...f.iotChecks].map((c) => c.photo) : []))
  )
  return [...record.attachments, ...itemPhotos].flatMap((p) => {
    const ref = driveRef(p)
    return ref ? [ref] : []
  })
}

function driveFailure(error: unknown): { ok: false; error: string; status: number } {
  if (error instanceof DriveError) {
    console.error('Checklist photo: Drive', error.status, error.code)
    const status = error.status === 400 || error.status === 413 ? error.status : error.status === 404 ? 400 : 502
    return { ok: false, error: error.message, status }
  }
  throw error
}

async function removeDriveFiles(record: ChecklistRecord): Promise<void> {
  const refs = allDriveRefs(record)
  if (refs.length === 0) return
  const client = getDriveReadClient()
  if (!client) {
    console.error('Checklist photo: Drive belum dikonfigurasi, foto checklist yang dihapus tertinggal di Drive', refs.length)
    return
  }
  const results = await Promise.allSettled(refs.map((r) => client.remove(r.ref, r.sig)))
  const failed = results.filter((r) => r.status === 'rejected').length
  if (failed > 0) console.error('Checklist photo: foto gagal dibersihkan dari Drive', failed)
}

async function saveLocalPhoto(
  checklistId: string,
  slotId: string,
  bytes: Uint8Array,
  detected: { ext: string; mime: string },
  meta: { caption?: string; takenAt?: string },
  userId: string
): Promise<{ ok: true; photo: ChecklistPhoto } | { ok: false; error: string; status: number }> {
  return queued(async () => {
    const list = await readStored()
    const target = list.find((c) => c.id === checklistId)
    if (!target) return { ok: false, error: 'Checklist tidak ditemukan.', status: 404 }

    const fileName = `${slotId}.${detected.ext}`
    const applied = applyPhoto(target, slotId, (p) => ({
      fileName,
      mimeType: detected.mime,
      ref: null,
      sig: null,
      caption: meta.caption !== undefined ? meta.caption.trim().slice(0, 240) : p.caption,
      takenAt: meta.takenAt !== undefined ? meta.takenAt.trim().slice(0, 40) : p.takenAt,
    }))
    if (!applied) return { ok: false, error: 'Simpan checklist dulu sebelum mengunggah foto ini.', status: 404 }

    const dir = file(PHOTOS_DIR, checklistId)
    await mkdir(dir, { recursive: true })
    const tempPath = file(PHOTOS_DIR, checklistId, `${fileName}.${randomUUID()}.tmp`)
    const finalPath = file(PHOTOS_DIR, checklistId, fileName)
    await writeFile(tempPath, bytes, { mode: 0o600 })
    await rename(tempPath, finalPath)
    await removeOtherExtensions(checklistId, slotId, detected.ext)

    const updated: ChecklistRecord = { ...applied.record, updatedAt: new Date().toISOString(), updatedBy: userId }
    await writeJson(
      CHECKLISTS_FILE,
      list.map((c) => (c.id === checklistId ? updated : c))
    )
    return { ok: true, photo: applied.photo }
  })
}

export async function saveChecklistPhoto(
  checklistId: string,
  slotId: string,
  bytes: Uint8Array,
  meta: { caption?: string; takenAt?: string },
  userId: string
): Promise<{ ok: true; photo: ChecklistPhoto } | { ok: false; error: string; status: number }> {
  if (!isChecklistId(checklistId) || !isSlot(slotId)) {
    return { ok: false, error: 'Parameter foto tidak valid.', status: 400 }
  }
  if (bytes.length === 0 || bytes.length > MAX_PHOTO_BYTES) {
    return { ok: false, error: 'Ukuran foto harus kurang dari 5 MB.', status: 400 }
  }
  const detected = detectImageType(bytes)
  if (!detected) {
    return { ok: false, error: 'Format foto harus JPEG, PNG, atau WebP.', status: 400 }
  }

  const drive = getDriveWriteClient()
  if (!drive) return saveLocalPhoto(checklistId, slotId, bytes, detected, meta, userId)

  const record = await getChecklist(checklistId)
  if (!record) return { ok: false, error: 'Checklist tidak ditemukan.', status: 404 }
  if (!findPhoto(record, slotId)) {
    return { ok: false, error: 'Simpan checklist dulu sebelum mengunggah foto ini.', status: 404 }
  }
  const storeCode = record.info.storeCode.trim()
  if (!storeCode) {
    return {
      ok: false,
      error: 'Pilih toko dari daftar di Informasi Toko dulu agar foto masuk ke folder toko di Google Drive.',
      status: 400,
    }
  }

  // The upload runs outside the shared queue so a slow Drive call does not hold other stored data.
  const fileName = `${slotId}.${detected.ext}`
  let uploaded: { ref: string; sig: string }
  try {
    uploaded = await drive.upload({
      storeCode,
      category: driveCategoryFor(record, slotId),
      fileName,
      bytes,
      mimeType: detected.mime,
    })
  } catch (error) {
    return driveFailure(error)
  }

  const saved = await queued(async () => {
    const list = await readStored()
    const target = list.find((c) => c.id === checklistId)
    if (!target) return null
    const applied = applyPhoto(target, slotId, (p) => ({
      fileName,
      mimeType: detected.mime,
      ref: uploaded.ref,
      sig: uploaded.sig,
      caption: meta.caption !== undefined ? meta.caption.trim().slice(0, 240) : p.caption,
      takenAt: meta.takenAt !== undefined ? meta.takenAt.trim().slice(0, 40) : p.takenAt,
    }))
    if (!applied) return null
    const updated: ChecklistRecord = { ...applied.record, updatedAt: new Date().toISOString(), updatedBy: userId }
    await writeJson(
      CHECKLISTS_FILE,
      list.map((c) => (c.id === checklistId ? updated : c))
    )
    return applied.photo
  })

  if (!saved) {
    await drive.remove(uploaded.ref, uploaded.sig).catch(() => undefined)
    return { ok: false, error: 'Checklist berubah saat foto diunggah. Ulangi unggah foto.', status: 409 }
  }
  const previous = driveRef(findPhoto(record, slotId))
  if (previous) {
    await drive.remove(previous.ref, previous.sig).catch((error: unknown) => {
      console.error('Checklist photo: foto lama gagal dibersihkan dari Drive', (error as DriveError).code)
    })
  }
  return { ok: true, photo: saved }
}

export async function readChecklistPhoto(
  checklistId: string,
  slotId: string
): Promise<{ bytes: Buffer; mimeType: string } | null> {
  if (!isChecklistId(checklistId) || !isSlot(slotId)) return null
  const record = await getChecklist(checklistId)
  if (!record) return null
  const entry = findPhoto(record, slotId)
  if (!entry?.fileName) return null

  const remote = driveRef(entry)
  if (remote) {
    const client = getDriveReadClient()
    if (!client) {
      throw new DriveError(502, 'not_configured', 'Penyimpanan foto di Google Drive belum dikonfigurasi dengan benar. Hubungi admin.')
    }
    const photo = await client.read(remote.ref, remote.sig)
    if (!photo) return null
    const detected = detectImageType(photo.bytes)
    return detected ? { bytes: Buffer.from(photo.bytes), mimeType: detected.mime } : null
  }

  // The stored fileName must be exactly slotId.<ext> before anything is read from disk.
  const match = entry.fileName.match(/^(.+)\.(jpg|png|webp)$/)
  if (!match || match[1] !== slotId) return null

  try {
    const bytes = await readFile(file(PHOTOS_DIR, checklistId, entry.fileName))
    const detected = detectImageType(bytes)
    if (!detected) return null
    return { bytes, mimeType: detected.mime }
  } catch {
    return null
  }
}

export async function deleteChecklistPhoto(
  checklistId: string,
  slotId: string,
  userId: string
): Promise<{ ok: true } | { ok: false; error: string; status: number }> {
  if (!isChecklistId(checklistId) || !isSlot(slotId)) {
    return { ok: false, error: 'Parameter foto tidak valid.', status: 400 }
  }
  const record = await getChecklist(checklistId)
  if (!record) return { ok: false, error: 'Checklist tidak ditemukan.', status: 404 }

  const remote = driveRef(findPhoto(record, slotId))
  if (remote) {
    const client = getDriveReadClient()
    if (!client) {
      return { ok: false, error: 'Penyimpanan foto di Google Drive belum dikonfigurasi dengan benar. Hubungi admin.', status: 502 }
    }
    try {
      await client.remove(remote.ref, remote.sig)
    } catch (error) {
      return driveFailure(error)
    }
  }

  return queued(async () => {
    const list = await readStored()
    const target = list.find((c) => c.id === checklistId)
    if (!target) return { ok: false, error: 'Checklist tidak ditemukan.', status: 404 }

    await removeOtherExtensions(checklistId, slotId)
    const applied = applyPhoto(target, slotId, () => ({ fileName: null, mimeType: null, ref: null, sig: null }))
    if (!applied) return { ok: true }
    const updated: ChecklistRecord = { ...applied.record, updatedAt: new Date().toISOString(), updatedBy: userId }
    await writeJson(
      CHECKLISTS_FILE,
      list.map((c) => (c.id === checklistId ? updated : c))
    )
    return { ok: true }
  })
}

export async function getChecklistLookupOptions(): Promise<ChecklistLookupOption> {
  const [stores, devices, equipmentTypes] = await Promise.all([
    getStores().catch(() => []),
    getIotDeviceDataList().catch(() => []),
    getEquipmentTypes().catch(() => [] as CatalogType[]),
  ])
  return {
    stores: stores
      .map((s) => ({
        code: s.code,
        name: s.name,
        branch: s.branch,
        deviceId: s.deviceId ?? '',
      }))
      .sort((a, b) => a.code.localeCompare(b.code)),
    devices: devices
      .map((d) => ({
        id: d.deviceId,
        name: d.deviceName,
        storeCode: d.storeCode ?? '',
      }))
      .sort((a, b) => a.id.localeCompare(b.id)),
    equipmentTypes,
  }
}

export type { StoreChecklistPayload as ChecklistPayload, ChecklistRecord }
