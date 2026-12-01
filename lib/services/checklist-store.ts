import 'server-only'
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, rm, unlink, writeFile } from 'node:fs/promises'
import {
  DEFAULT_MASTER_LIST,
  MAX_PHOTO_BYTES,
  detectImageType,
  isChecklistId,
  isChecklistVisible,
  isPhotoSlotId,
  parseChecklistInput,
  type ChecklistPayload,
  type ChecklistRecord,
  type MasterListSettings,
  type PhotoEntry,
} from '@/lib/checklist'
import type { AccessScope } from '@/lib/auth/access-rules'
import { file, isStoreConfigured, queued, readJson, StoreError, writeJson } from '@/lib/services/data-files'
import { getIotDeviceDataList, getStores } from '@/lib/services/store-service'

export { isStoreConfigured, StoreError }

const CHECKLISTS_FILE = 'checklists.json'
const MASTER_FILE = 'checklist-master.json'
const PHOTOS_DIR = 'checklist-photos'
const EXTENSIONS = ['jpg', 'png', 'webp'] as const

export interface ChecklistLookupOption {
  stores: { code: string; name: string; branch: string; deviceId: string }[]
  devices: { id: string; name: string; storeCode: string }[]
}

export async function readChecklists(): Promise<ChecklistRecord[]> {
  if (!isStoreConfigured()) return []
  const list = await readJson<ChecklistRecord[]>(CHECKLISTS_FILE, [])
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
    const list = await readJson<ChecklistRecord[]>(CHECKLISTS_FILE, [])
    const existing = id ? list.find((c) => c.id === id) : undefined
    if (id && !existing) {
      return { ok: false, error: 'Checklist tidak ditemukan.', status: 404 }
    }

    const parsed = parseChecklistInput(rawInput, existing?.photos)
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
  return queued(async () => {
    const list = await readJson<ChecklistRecord[]>(CHECKLISTS_FILE, [])
    const next = list.filter((item) => item.id !== id)
    if (next.length === list.length) return false
    await writeJson(CHECKLISTS_FILE, next)
    await rm(file(PHOTOS_DIR, id), { recursive: true, force: true }).catch(() => undefined)
    return true
  })
}

export async function readMasterList(): Promise<MasterListSettings> {
  if (!isStoreConfigured()) return { ...DEFAULT_MASTER_LIST, tolerances: { ...DEFAULT_MASTER_LIST.tolerances } }
  const saved = await readJson<MasterListSettings | null>(MASTER_FILE, null)
  if (!saved) return { ...DEFAULT_MASTER_LIST, tolerances: { ...DEFAULT_MASTER_LIST.tolerances } }
  return {
    equipmentTypes: saved.equipmentTypes?.length ? saved.equipmentTypes : [...DEFAULT_MASTER_LIST.equipmentTypes],
    locationTypes: saved.locationTypes?.length ? saved.locationTypes : [...DEFAULT_MASTER_LIST.locationTypes],
    officers: Array.isArray(saved.officers) ? saved.officers : [],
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

export async function saveChecklistPhoto(
  checklistId: string,
  slotId: string,
  bytes: Uint8Array,
  meta: { caption?: string; takenAt?: string },
  userId: string
): Promise<{ ok: true; photo: PhotoEntry } | { ok: false; error: string; status: number }> {
  if (!isChecklistId(checklistId) || !isPhotoSlotId(slotId)) {
    return { ok: false, error: 'Parameter foto tidak valid.', status: 400 }
  }
  if (bytes.length === 0 || bytes.length > MAX_PHOTO_BYTES) {
    return { ok: false, error: 'Ukuran foto harus kurang dari 5 MB.', status: 400 }
  }
  const detected = detectImageType(bytes)
  if (!detected) {
    return { ok: false, error: 'Format foto harus JPEG, PNG, atau WebP.', status: 400 }
  }

  return queued(async () => {
    const list = await readJson<ChecklistRecord[]>(CHECKLISTS_FILE, [])
    const target = list.find((c) => c.id === checklistId)
    if (!target) return { ok: false, error: 'Checklist tidak ditemukan.', status: 404 }

    const dir = file(PHOTOS_DIR, checklistId)
    await mkdir(dir, { recursive: true })
    const fileName = `${slotId}.${detected.ext}`
    const tempPath = file(PHOTOS_DIR, checklistId, `${fileName}.${randomUUID()}.tmp`)
    const finalPath = file(PHOTOS_DIR, checklistId, fileName)
    await writeFile(tempPath, bytes, { mode: 0o600 })
    await rename(tempPath, finalPath)
    await removeOtherExtensions(checklistId, slotId, detected.ext)

    let updatedPhoto: PhotoEntry | null = null
    const nextPhotos = target.photos.map((p) => {
      if (p.slotId !== slotId) return p
      updatedPhoto = {
        ...p,
        fileName,
        mimeType: detected.mime,
        caption: meta.caption !== undefined ? meta.caption.trim().slice(0, 240) : p.caption,
        takenAt: meta.takenAt !== undefined ? meta.takenAt.trim().slice(0, 40) : p.takenAt,
        attached: true,
      }
      return updatedPhoto
    })

    const now = new Date().toISOString()
    const updated: ChecklistRecord = { ...target, photos: nextPhotos, updatedAt: now, updatedBy: userId }
    await writeJson(
      CHECKLISTS_FILE,
      list.map((c) => (c.id === checklistId ? updated : c))
    )
    return { ok: true, photo: updatedPhoto! }
  })
}

export async function readChecklistPhoto(
  checklistId: string,
  slotId: string
): Promise<{ bytes: Buffer; mimeType: string } | null> {
  if (!isChecklistId(checklistId) || !isPhotoSlotId(slotId)) return null
  const record = await getChecklist(checklistId)
  const entry = record?.photos.find((p) => p.slotId === slotId)
  if (!entry?.fileName) return null

  // Validate stored fileName matches strict slotId.<ext> before reading from disk.
  const match = entry.fileName.match(/^([a-z0-9-]+)\.(jpg|png|webp)$/)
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
  if (!isChecklistId(checklistId) || !isPhotoSlotId(slotId)) {
    return { ok: false, error: 'Parameter foto tidak valid.', status: 400 }
  }
  return queued(async () => {
    const list = await readJson<ChecklistRecord[]>(CHECKLISTS_FILE, [])
    const target = list.find((c) => c.id === checklistId)
    if (!target) return { ok: false, error: 'Checklist tidak ditemukan.', status: 404 }

    await removeOtherExtensions(checklistId, slotId)
    const nextPhotos = target.photos.map((p) =>
      p.slotId === slotId ? { ...p, fileName: null, mimeType: null, attached: false } : p
    )
    const updated: ChecklistRecord = {
      ...target,
      photos: nextPhotos,
      updatedAt: new Date().toISOString(),
      updatedBy: userId,
    }
    await writeJson(
      CHECKLISTS_FILE,
      list.map((c) => (c.id === checklistId ? updated : c))
    )
    return { ok: true }
  })
}

export async function getChecklistLookupOptions(): Promise<ChecklistLookupOption> {
  const [stores, devices] = await Promise.all([
    getStores().catch(() => []),
    getIotDeviceDataList().catch(() => []),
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
  }
}

export type { ChecklistPayload }
