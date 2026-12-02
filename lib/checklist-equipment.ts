// Pure rules for the per-equipment checklist: one checklist per store, many equipment rows,
// each with an install form and an optional removal form that both need two signatures.
// No Next.js or database imports so `node --test` can load it directly.

import {
  EQUIPMENT_CHECKS,
  PHOTO_SLOTS,
  buildChecklistSheets,
  createEmptyChecklist,
  evaluateMeasurementRow,
  statusLabel,
  IOT_CHECKS,
  VERIFICATION_CHECKS,
  cleanNumber,
  cleanString,
  cleanStatus,
  normalizeMeasurements,
  parseTolerances,
} from './checklist.ts'
import type {
  CheckAnswer,
  CheckDefinition,
  ChecklistPayload,
  MasterListSettings,
  MeasurementRow,
  PhotoEntry,
  ToleranceConfig,
} from './checklist.ts'
import type { CellValue, Sheet } from './xlsx.ts'

export type FormKind = 'install' | 'removal'
export type FormState = 'open' | 'selesai'
export type RowFormState = 'belum' | FormState

export interface ItemPhoto {
  fileName: string | null
  mimeType: string | null
  caption: string
  takenAt: string
  // Set when the file lives in Google Drive; fileName then only marks that a file exists.
  ref?: string | null
  sig?: string | null
}

export interface PhotoCheck extends CheckAnswer {
  photo: ItemPhoto
}

export interface Signature {
  name: string
  signedAt: string
}

export interface FormApproval {
  auditor: Signature
  storeTeam: Signature
}

export interface EquipmentForm {
  kind: FormKind
  equipmentChecks: PhotoCheck[]
  iotChecks: PhotoCheck[]
  verificationChecks: CheckAnswer[]
  findingsNote: string
  approval: FormApproval
}

export interface EquipmentEntry {
  id: string
  equipmentType: string
  equipmentName: string
  equipmentId: string
  nameplatePowerW: number | null
  nameplateCurrentA: number | null
  iotDeviceId: string
  duration: string
  install: EquipmentForm | null
  removal: EquipmentForm | null
}

export interface StoreInfo {
  locationType: string
  locationName: string
  storeCode: string
  deviceId: string
  measurementDate: string
  startTime: string
  officerName: string
  purpose: string
}

export interface Attachment {
  id: string
  category: string
  caption: string
  takenAt: string
  fileName: string | null
  mimeType: string | null
  ref?: string | null
  sig?: string | null
}

export interface StoreChecklistPayload {
  version: 2
  info: StoreInfo
  equipment: EquipmentEntry[]
  measurements: MeasurementRow[]
  attachments: Attachment[]
  tolerances: ToleranceConfig
}

export interface IotDeviceInfo {
  id: string
  name: string
  model?: string
  serial?: string
  ctRating?: string
  ctDirection?: string
}

export interface EquipmentTableRow {
  id: string
  equipmentType: string
  equipmentName: string
  equipmentId: string
  iotDeviceId: string
  duration: string
  install: RowFormState
  removal: RowFormState
  canRemove: boolean
}

export const MAX_EQUIPMENT_PER_CHECKLIST = 50
export const MAX_ATTACHMENTS_PER_CHECKLIST = 100

const ATTACHMENT_ID_PATTERN = /^[a-zA-Z0-9-]{3,40}$/

export function isAttachmentId(value: unknown): value is string {
  return typeof value === 'string' && ATTACHMENT_ID_PATTERN.test(value)
}

export function createAttachment(id: string, category = ''): Attachment {
  return { id, category, caption: '', takenAt: '', fileName: null, mimeType: null }
}

// Photos saved before attachments existed keep their file name, so the id stays the old slot id.
export function attachmentsFromPhotos(photos: readonly PhotoEntry[]): Attachment[] {
  const categories = new Map(PHOTO_SLOTS.map((s) => [s.id, s.category]))
  return photos
    .filter((p) => p.fileName)
    .map((p) => ({
      id: p.slotId,
      category: categories.get(p.slotId) ?? '',
      caption: p.caption,
      takenAt: p.takenAt,
      fileName: p.fileName,
      mimeType: p.mimeType,
    }))
}

function normalizeAttachments(raw: unknown, existing: readonly Attachment[] | undefined): Attachment[] {
  const out: Attachment[] = []
  if (!Array.isArray(raw)) return out
  const used = new Set<string>()
  const saved = new Map((existing ?? []).map((a) => [a.id, a]))
  for (const item of raw.slice(0, MAX_ATTACHMENTS_PER_CHECKLIST)) {
    const a = asRecord(item)
    let id = isAttachmentId(a.id) && !used.has(a.id) ? a.id : ''
    if (!id) {
      let n = used.size
      do {
        id = `att${String(n).padStart(4, '0')}`
        n += 1
      } while (used.has(id))
    }
    used.add(id)
    const prev = saved.get(id)
    // File name and type belong to the server; they are kept only when they still match this id.
    const keepFile = prev?.fileName?.startsWith(`${id}.`) === true
    out.push({
      id,
      category: cleanString(a.category, 120),
      caption: cleanString(a.caption, 240),
      takenAt: cleanString(a.takenAt, 40),
      fileName: keepFile ? prev!.fileName : null,
      mimeType: keepFile ? prev!.mimeType : null,
      ref: keepFile ? (prev!.ref ?? null) : null,
      sig: keepFile ? (prev!.sig ?? null) : null,
    })
  }
  return out
}

const ENTRY_ID_PATTERN = /^[a-zA-Z0-9]{6,32}$/
const CHECK_ID_PATTERN = /^[a-z]+-[a-z]+$/
const PHOTO_CHECK_IDS = new Set([...EQUIPMENT_CHECKS, ...IOT_CHECKS].map((d) => d.id))
const EMPTY_SIGNATURE: Signature = { name: '', signedAt: '' }

function emptyPhoto(): ItemPhoto {
  return { fileName: null, mimeType: null, caption: '', takenAt: '' }
}

function photoChecks(defs: readonly CheckDefinition[]): PhotoCheck[] {
  return defs.map((d) => ({ id: d.id, label: d.label, status: '', note: '', photo: emptyPhoto() }))
}

export function createEquipmentForm(kind: FormKind): EquipmentForm {
  return {
    kind,
    equipmentChecks: photoChecks(EQUIPMENT_CHECKS),
    iotChecks: photoChecks(IOT_CHECKS),
    verificationChecks:
      kind === 'install' ? VERIFICATION_CHECKS.map((d) => ({ id: d.id, label: d.label, status: '', note: '' })) : [],
    findingsNote: '',
    approval: { auditor: { ...EMPTY_SIGNATURE }, storeTeam: { ...EMPTY_SIGNATURE } },
  }
}

export function createEquipmentEntry(id: string): EquipmentEntry {
  return {
    id,
    equipmentType: '',
    equipmentName: '',
    equipmentId: '',
    nameplatePowerW: null,
    nameplateCurrentA: null,
    iotDeviceId: '',
    duration: '7 x 24 Jam',
    install: null,
    removal: null,
  }
}

export function itemPhotoSlot(entryId: string, kind: FormKind, checkId: string): string {
  return `${entryId}.${kind}.${checkId}`
}

export function parseItemPhotoSlot(slot: unknown): { entryId: string; kind: FormKind; checkId: string } | null {
  if (typeof slot !== 'string') return null
  const parts = slot.split('.')
  if (parts.length !== 3) return null
  const [entryId, kind, checkId] = parts
  if (!ENTRY_ID_PATTERN.test(entryId)) return null
  if (kind !== 'install' && kind !== 'removal') return null
  if (!CHECK_ID_PATTERN.test(checkId) || !PHOTO_CHECK_IDS.has(checkId)) return null
  return { entryId, kind, checkId }
}

export function isItemPhotoSlot(slot: unknown): slot is string {
  return parseItemPhotoSlot(slot) !== null
}

function signed(sig: Signature): boolean {
  return sig.name.trim() !== '' && sig.signedAt.trim() !== ''
}

export function formState(form: EquipmentForm): FormState {
  const checks: CheckAnswer[] = [...form.equipmentChecks, ...form.iotChecks, ...form.verificationChecks]
  const answered = checks.every((c) => c.status !== '')
  return answered && signed(form.approval.auditor) && signed(form.approval.storeTeam) ? 'selesai' : 'open'
}

export function canStartRemoval(entry: EquipmentEntry): boolean {
  return entry.install !== null && formState(entry.install) === 'selesai'
}

// Fills model/serial and CT rating/direction from the linked device, but never over a
// check the auditor already touched.
export function autofillIotChecks(form: EquipmentForm, device: IotDeviceInfo): EquipmentForm {
  const model = device.model?.trim() ?? ''
  const serial = device.serial?.trim() ?? ''
  const ctRating = device.ctRating?.trim() ?? ''
  const ctDirection = device.ctDirection?.trim() ?? ''

  const modelNote = [model && `Model ${model}`, serial && `Serial ${serial}`].filter(Boolean).join(', ')
  const ctNote = [ctRating && `Rating CT ${ctRating}`, ctDirection && `Arah ${ctDirection}`].filter(Boolean).join(', ')

  const fills: Record<string, { note: string; complete: boolean }> = {
    'iot-model': { note: modelNote, complete: Boolean(model && serial) },
    'iot-ct': { note: ctNote, complete: Boolean(ctRating && ctDirection) },
  }

  return {
    ...form,
    iotChecks: form.iotChecks.map((check) => {
      const fill = fills[check.id]
      if (!fill || check.status !== '' || check.note !== '') return check
      return { ...check, note: fill.note, status: fill.complete ? 'ok' : '' }
    }),
  }
}

function rowState(form: EquipmentForm | null): RowFormState {
  return form === null ? 'belum' : formState(form)
}

export function equipmentTableRows(equipment: readonly EquipmentEntry[]): EquipmentTableRow[] {
  return equipment.map((e) => ({
    id: e.id,
    equipmentType: e.equipmentType,
    equipmentName: e.equipmentName,
    equipmentId: e.equipmentId,
    iotDeviceId: e.iotDeviceId,
    duration: e.duration,
    install: rowState(e.install),
    removal: rowState(e.removal),
    canRemove: canStartRemoval(e),
  }))
}

function legacyAnswers(defs: readonly CheckDefinition[], answers: readonly CheckAnswer[]): PhotoCheck[] {
  const byId = new Map(answers.map((a) => [a.id, a]))
  return defs.map((d) => {
    const found = byId.get(d.id)
    return { id: d.id, label: d.label, status: found?.status ?? '', note: found?.note ?? '', photo: emptyPhoto() }
  })
}

export function migrateLegacyChecklist(legacy: ChecklistPayload): StoreChecklistPayload {
  const info = legacy.info
  const checks = [...legacy.equipmentChecks, ...legacy.iotChecks, ...legacy.verificationChecks]
  const hasEquipment =
    Boolean(info.equipmentType || info.equipmentName || info.equipmentId) || checks.some((c) => c.status !== '')

  const equipment: EquipmentEntry[] = []
  if (hasEquipment) {
    const sign = legacy.signOff
    const install: EquipmentForm = {
      kind: 'install',
      equipmentChecks: legacyAnswers(EQUIPMENT_CHECKS, legacy.equipmentChecks),
      iotChecks: legacyAnswers(IOT_CHECKS, legacy.iotChecks),
      verificationChecks: VERIFICATION_CHECKS.map((d) => {
        const found = legacy.verificationChecks.find((c) => c.id === d.id)
        return { id: d.id, label: d.label, status: found?.status ?? '', note: found?.note ?? '' }
      }),
      findingsNote: legacy.findingsNote,
      approval: {
        auditor: { name: sign.officerName, signedAt: sign.officerName ? sign.signedDate : '' },
        storeTeam: { name: sign.storeTeamName, signedAt: sign.storeTeamName ? sign.signedDate : '' },
      },
    }
    equipment.push({
      id: 'legacy0001',
      equipmentType: info.equipmentType,
      equipmentName: info.equipmentName,
      equipmentId: info.equipmentId,
      nameplatePowerW: info.nameplatePowerW,
      nameplateCurrentA: info.nameplateCurrentA,
      iotDeviceId: info.deviceId,
      duration: info.duration,
      install,
      removal: null,
    })
  }

  return {
    version: 2,
    info: {
      locationType: info.locationType,
      locationName: info.locationName,
      storeCode: info.storeCode,
      deviceId: info.deviceId,
      measurementDate: info.measurementDate,
      startTime: info.startTime,
      officerName: info.officerName,
      purpose: info.purpose,
    },
    equipment,
    measurements: legacy.measurements,
    attachments: attachmentsFromPhotos(legacy.photos),
    tolerances: legacy.tolerances,
  }
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : {}
}

function parseSignature(raw: unknown): Signature {
  const obj = asRecord(raw)
  return { name: cleanString(obj.name, 140), signedAt: cleanString(obj.signedAt, 20) }
}

function rawChecksById(raw: unknown): Map<string, Record<string, unknown>> {
  const byId = new Map<string, Record<string, unknown>>()
  if (!Array.isArray(raw)) return byId
  for (const entry of raw) {
    const obj = asRecord(entry)
    if (typeof obj.id === 'string') byId.set(obj.id, obj)
  }
  return byId
}

function parsePhotoChecks(
  raw: unknown,
  defs: readonly CheckDefinition[],
  entryId: string,
  kind: FormKind,
  saved: EquipmentForm | null | undefined
): PhotoCheck[] {
  const byId = rawChecksById(raw)
  const savedChecks = [...(saved?.equipmentChecks ?? []), ...(saved?.iotChecks ?? [])]
  return defs.map((def) => {
    const found = byId.get(def.id)
    const incoming = asRecord(found?.photo)
    const slot = itemPhotoSlot(entryId, kind, def.id)
    const savedPhoto = savedChecks.find((c) => c.id === def.id)?.photo
    // File name and type belong to the server; they are kept only when they still match this slot.
    const keepFile = savedPhoto?.fileName?.startsWith(`${slot}.`) === true
    return {
      id: def.id,
      label: def.label,
      status: cleanStatus(found?.status),
      note: cleanString(found?.note, 300),
      photo: {
        fileName: keepFile ? savedPhoto!.fileName : null,
        mimeType: keepFile ? savedPhoto!.mimeType : null,
        ref: keepFile ? (savedPhoto!.ref ?? null) : null,
        sig: keepFile ? (savedPhoto!.sig ?? null) : null,
        caption: cleanString(incoming.caption, 240),
        takenAt: cleanString(incoming.takenAt, 40),
      },
    }
  })
}

function parseForm(
  raw: unknown,
  kind: FormKind,
  entryId: string,
  saved: EquipmentForm | null | undefined
): EquipmentForm | null {
  if (!raw || typeof raw !== 'object') return null
  const obj = asRecord(raw)
  const approval = asRecord(obj.approval)
  const verificationById = rawChecksById(obj.verificationChecks)
  return {
    kind,
    equipmentChecks: parsePhotoChecks(obj.equipmentChecks, EQUIPMENT_CHECKS, entryId, kind, saved),
    iotChecks: parsePhotoChecks(obj.iotChecks, IOT_CHECKS, entryId, kind, saved),
    verificationChecks:
      kind === 'install'
        ? VERIFICATION_CHECKS.map((def) => {
            const found = verificationById.get(def.id)
            return {
              id: def.id,
              label: def.label,
              status: cleanStatus(found?.status),
              note: cleanString(found?.note, 300),
            }
          })
        : [],
    findingsNote: cleanString(obj.findingsNote, 2000),
    approval: { auditor: parseSignature(approval.auditor), storeTeam: parseSignature(approval.storeTeam) },
  }
}

function uniqueEntryId(candidate: unknown, used: Set<string>): string {
  if (typeof candidate === 'string' && ENTRY_ID_PATTERN.test(candidate) && !used.has(candidate)) {
    used.add(candidate)
    return candidate
  }
  let n = used.size
  let id = `item${String(n).padStart(4, '0')}`
  while (used.has(id)) {
    n += 1
    id = `item${String(n).padStart(4, '0')}`
  }
  used.add(id)
  return id
}

export function parseStoreChecklistInput(
  raw: unknown,
  existing?: StoreChecklistPayload
): { ok: true; value: StoreChecklistPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') return { ok: false, error: 'Data checklist tidak valid.' }
  const obj = raw as Record<string, unknown>
  const rawInfo = asRecord(obj.info)

  const locationName = cleanString(rawInfo.locationName, 160)
  if (!locationName) return { ok: false, error: 'Nama lokasi wajib diisi.' }

  const tolerances = parseTolerances(obj.tolerances)
  if (!tolerances.ok) return tolerances

  const used = new Set<string>()
  const equipment: EquipmentEntry[] = []
  const rawEquipment = Array.isArray(obj.equipment) ? obj.equipment.slice(0, MAX_EQUIPMENT_PER_CHECKLIST) : []

  for (const item of rawEquipment) {
    const e = asRecord(item)
    const id = uniqueEntryId(e.id, used)
    const savedEntry = existing?.equipment.find((s) => s.id === id)
    const install = parseForm(e.install, 'install', id, savedEntry?.install)
    const removal = parseForm(e.removal, 'removal', id, savedEntry?.removal)

    if (removal && !savedEntry?.removal && !(install && formState(install) === 'selesai')) {
      return {
        ok: false,
        error: 'Form pelepasan hanya bisa dibuat setelah form pemasangan selesai dan disetujui auditor dan tim toko.',
      }
    }

    equipment.push({
      id,
      equipmentType: cleanString(e.equipmentType, 80),
      equipmentName: cleanString(e.equipmentName, 140),
      equipmentId: cleanString(e.equipmentId, 80),
      nameplatePowerW: cleanNumber(e.nameplatePowerW),
      nameplateCurrentA: cleanNumber(e.nameplateCurrentA),
      iotDeviceId: cleanString(e.iotDeviceId, 64),
      duration: cleanString(e.duration, 60),
      install,
      removal,
    })
  }

  return {
    ok: true,
    value: {
      version: 2,
      info: {
        locationType: cleanString(rawInfo.locationType, 80) || 'Toko',
        locationName,
        storeCode: cleanString(rawInfo.storeCode, 32).toUpperCase(),
        deviceId: cleanString(rawInfo.deviceId, 64),
        measurementDate: cleanString(rawInfo.measurementDate, 20),
        startTime: cleanString(rawInfo.startTime, 20),
        officerName: cleanString(rawInfo.officerName, 140),
        purpose: cleanString(rawInfo.purpose, 240),
      },
      equipment,
      measurements: normalizeMeasurements(obj.measurements),
      attachments: normalizeAttachments(obj.attachments, existing?.attachments),
      tolerances: tolerances.value,
    },
  }
}

export interface StoreChecklistRecord extends StoreChecklistPayload {
  id: string
  createdAt: string
  updatedAt: string
  createdBy: string
  updatedBy: string
}

// Records saved before the per-equipment model have no `version`; they are converted when read.
export function normalizeStoredRecord(raw: unknown): StoreChecklistRecord | null {
  const obj = asRecord(raw)
  if (typeof obj.id !== 'string' || !obj.id) return null
  const meta = {
    id: obj.id,
    createdAt: cleanString(obj.createdAt, 40),
    updatedAt: cleanString(obj.updatedAt, 40),
    createdBy: cleanString(obj.createdBy, 80),
    updatedBy: cleanString(obj.updatedBy, 80),
  }
  if (obj.version === 2) {
    const payload = raw as StoreChecklistPayload & { photos?: PhotoEntry[] }
    const { photos, ...rest } = payload
    const attachments = Array.isArray(rest.attachments)
      ? rest.attachments
      : attachmentsFromPhotos(Array.isArray(photos) ? photos : [])
    return { ...rest, attachments, ...meta }
  }
  return { ...migrateLegacyChecklist(raw as ChecklistPayload), ...meta }
}

function findForm(payload: StoreChecklistPayload, entryId: string, kind: FormKind): EquipmentForm | null {
  const entry = payload.equipment.find((e) => e.id === entryId)
  return (kind === 'install' ? entry?.install : entry?.removal) ?? null
}

export function getItemPhoto(payload: StoreChecklistPayload, slot: string): ItemPhoto | null {
  const parsed = parseItemPhotoSlot(slot)
  if (!parsed) return null
  const form = findForm(payload, parsed.entryId, parsed.kind)
  const check = [...(form?.equipmentChecks ?? []), ...(form?.iotChecks ?? [])].find((c) => c.id === parsed.checkId)
  return check?.photo ?? null
}

// Returns the equipment list with one item photo replaced, or null when the slot does not exist.
export function withItemPhoto(
  payload: StoreChecklistPayload,
  slot: string,
  patch: Partial<ItemPhoto>
): EquipmentEntry[] | null {
  const parsed = parseItemPhotoSlot(slot)
  if (!parsed || !findForm(payload, parsed.entryId, parsed.kind)) return null
  const patchChecks = (checks: PhotoCheck[]) =>
    checks.map((c) => (c.id === parsed.checkId ? { ...c, photo: { ...c.photo, ...patch } } : c))
  const known = [
    ...(findForm(payload, parsed.entryId, parsed.kind)?.equipmentChecks ?? []),
    ...(findForm(payload, parsed.entryId, parsed.kind)?.iotChecks ?? []),
  ].some((c) => c.id === parsed.checkId)
  if (!known) return null
  return payload.equipment.map((e) => {
    if (e.id !== parsed.entryId) return e
    const form = parsed.kind === 'install' ? e.install : e.removal
    if (!form) return e
    const next = { ...form, equipmentChecks: patchChecks(form.equipmentChecks), iotChecks: patchChecks(form.iotChecks) }
    return parsed.kind === 'install' ? { ...e, install: next } : { ...e, removal: next }
  })
}

export interface StoreChecklistSummary {
  equipmentCount: number
  installDone: number
  removalCount: number
  removalDone: number
  totalChecks: number
  answeredChecks: number
  notOkChecks: number
  photoCount: number
  measurementCount: number
  abnormalMeasurements: number
  status: 'complete' | 'issues' | 'draft'
}

export function summarizeStoreChecklist(item: StoreChecklistPayload): StoreChecklistSummary {
  const forms = item.equipment.flatMap((e) => [e.install, e.removal].filter((f): f is EquipmentForm => f !== null))
  const checks: CheckAnswer[] = forms.flatMap((f) => [...f.equipmentChecks, ...f.iotChecks, ...f.verificationChecks])
  const answeredChecks = checks.filter((c) => c.status !== '').length
  const notOkChecks = checks.filter((c) => c.status === 'not_ok').length

  const photoCount =
    item.attachments.filter((a) => a.fileName).length +
    forms.reduce((sum, f) => sum + [...f.equipmentChecks, ...f.iotChecks].filter((c) => c.photo.fileName).length, 0)
  const abnormalMeasurements = item.measurements.filter(
    (row) => evaluateMeasurementRow(row, item.tolerances).hasIssue
  ).length

  const installDone = item.equipment.filter((e) => e.install && formState(e.install) === 'selesai').length
  const removals = item.equipment.filter((e) => e.removal !== null)
  const removalDone = removals.filter((e) => formState(e.removal!) === 'selesai').length

  let status: StoreChecklistSummary['status'] = 'draft'
  if (notOkChecks > 0 || abnormalMeasurements > 0) status = 'issues'
  else if (
    item.equipment.length > 0 &&
    installDone === item.equipment.length &&
    removalDone === removals.length
  ) {
    status = 'complete'
  }

  return {
    equipmentCount: item.equipment.length,
    installDone,
    removalCount: removals.length,
    removalDone,
    totalChecks: checks.length,
    answeredChecks,
    notOkChecks,
    photoCount,
    measurementCount: item.measurements.length,
    abnormalMeasurements,
    status,
  }
}

function stateLabel(state: RowFormState): string {
  return state === 'selesai' ? 'Selesai' : state === 'open' ? 'Open' : 'Belum dibuat'
}

function checkRows(checks: readonly CheckAnswer[], withPhoto: boolean): CellValue[][] {
  return checks.map((c, i) => {
    const photo = 'photo' in c ? (c as PhotoCheck).photo : null
    const row: CellValue[] = [i + 1, c.label, statusLabel(c.status), c.note]
    if (withPhoto) row.push(photo?.fileName ? 'Ada' : '-')
    return row
  })
}

function formRows(entry: EquipmentEntry, form: EquipmentForm, index: number): CellValue[][] {
  const title = form.kind === 'install' ? 'FORM PEMASANGAN' : 'FORM PELEPASAN'
  const head: CellValue[] = ['No', 'Item pemeriksaan', 'Status', 'Keterangan', 'Foto']
  const rows: CellValue[][] = [
    [],
    [`${title} - Equipment ${index + 1}: ${entry.equipmentName || entry.equipmentType || '-'}`],
    ['B. KONDISI EQUIPMENT'],
    head,
    ...checkRows(form.equipmentChecks, true),
    ['C. PERANGKAT IoT'],
    head,
    ...checkRows(form.iotChecks, true),
  ]
  if (form.verificationChecks.length > 0) {
    rows.push(['D. VERIFIKASI PENGUKURAN'], ['No', 'Item pemeriksaan', 'Status', 'Keterangan'], ...checkRows(form.verificationChecks, false))
  }
  rows.push(
    ['Catatan temuan & tindak lanjut', form.findingsNote || '-'],
    ['Persetujuan Auditor', form.approval.auditor.name || '-', form.approval.auditor.signedAt || '-'],
    ['Persetujuan Tim Toko', form.approval.storeTeam.name || '-', form.approval.storeTeam.signedAt || '-']
  )
  return rows
}

export function buildStoreChecklistSheets(item: StoreChecklistPayload, master: MasterListSettings): Sheet[] {
  const table = equipmentTableRows(item.equipment)
  const form: CellValue[][] = [
    ['FORM CHECKLIST PENGUKURAN ENERGI IoT'],
    [],
    ['A. INFORMASI TOKO'],
    ['Tipe lokasi', item.info.locationType],
    ['Nama lokasi (toko / DC / cabang)', item.info.locationName],
    ['Kode toko', item.info.storeCode || '-'],
    ['Tanggal pengukuran', item.info.measurementDate || '-'],
    ['Jam mulai', item.info.startTime || '-'],
    ['Nama petugas', item.info.officerName || '-'],
    ['Tujuan & rencana durasi pengukuran', item.info.purpose || '-'],
    [],
    ['DAFTAR EQUIPMENT'],
    ['No', 'Jenis equipment', 'Nama equipment', 'ID equipment', 'Alat IoT', 'Lama pengukuran', 'Form pemasangan', 'Form pelepasan'],
    ...table.map((r, i): CellValue[] => [
      i + 1,
      r.equipmentType,
      r.equipmentName,
      r.equipmentId,
      r.iotDeviceId || '-',
      r.duration || '-',
      stateLabel(r.install),
      stateLabel(r.removal),
    ]),
  ]
  item.equipment.forEach((entry, i) => {
    if (entry.install) form.push(...formRows(entry, entry.install, i))
    if (entry.removal) form.push(...formRows(entry, entry.removal, i))
  })

  // Measurements, photo attachments and master list keep their layout; only the form sheet changes.
  const stub = createEmptyChecklist(item.info.measurementDate, item.tolerances)
  const rest = buildChecklistSheets({ ...stub, measurements: item.measurements }, master)
  const photoRows: CellValue[][] = [
    ['LAMPIRAN FOTO DOKUMENTASI'],
    ['Jumlah foto', item.attachments.filter((a) => a.fileName).length],
    [],
    ['No', 'Kategori foto', 'File Foto', 'Keterangan / waktu ambil', 'Terlampir?'],
    ...item.attachments.map((a, i): CellValue[] => [
      i + 1,
      a.category || '-',
      a.fileName ?? '-',
      [a.caption, a.takenAt].filter(Boolean).join(' | ') || '-',
      a.fileName ? 'Ya' : 'Tidak',
    ]),
  ]
  return [
    { name: 'Form Checklist', rows: form },
    rest[1],
    { name: 'Lampiran Foto', rows: photoRows, headerRow: 3 },
    rest[3],
  ]
}

export function createEmptyStoreChecklist(
  today: string,
  tolerances: ToleranceConfig,
  officerName = ''
): StoreChecklistPayload {
  return {
    version: 2,
    info: {
      locationType: 'Toko',
      locationName: '',
      storeCode: '',
      deviceId: '',
      measurementDate: today,
      startTime: '',
      officerName,
      purpose: 'Pengukuran konsumsi energi equipment',
    },
    equipment: [],
    measurements: [],
    attachments: [],
    tolerances: { ...tolerances },
  }
}

// The Drive subfolder name for a photo: the user's own category, or the form and equipment it belongs to.
export function driveCategoryFor(record: StoreChecklistPayload, slotId: string): string {
  const item = parseItemPhotoSlot(slotId)
  if (!item) return record.attachments.find((a) => a.id === slotId)?.category.trim() || 'Lainnya'
  const entry = record.equipment.find((e) => e.id === item.entryId)
  const label = entry?.equipmentName || entry?.equipmentType || 'Equipment'
  return `${item.kind === 'install' ? 'Pemasangan' : 'Pelepasan'} ${label}`
}
