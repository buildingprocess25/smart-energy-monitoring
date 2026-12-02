// Pure checklist domain rules, tolerance checks, validation, and 4-sheet XLSX builder.
// Kept free of Next.js or database imports so `node --test` can load it directly.

import type { AccessScope } from './auth/access-rules.ts'
import type { CellValue, Sheet } from './xlsx.ts'

export type CheckStatus = '' | 'ok' | 'not_ok' | 'na'

export interface CheckDefinition {
  id: string
  label: string
}

export interface CheckAnswer {
  id: string
  label: string
  status: CheckStatus
  note: string
}

export interface DocRow {
  id: string
  label: string
  status: CheckStatus
  note: string
}

export interface ToleranceConfig {
  nominalVoltageV: number
  voltageTolerancePct: number
  nominalFrequencyHz: number
  frequencyToleranceHz: number
  clampDiffTolerancePct: number
}

export interface MasterListSettings {
  equipmentTypes: string[]
  locationTypes: string[]
  officers: string[]
  photoCategories: string[]
  tolerances: ToleranceConfig
}

export interface ChecklistGeneralInfo {
  locationType: string
  locationName: string
  storeCode: string
  deviceId: string
  measurementDate: string
  startTime: string
  duration: string
  equipmentType: string
  equipmentName: string
  equipmentId: string
  nameplatePowerW: number | null
  nameplateCurrentA: number | null
  officerName: string
  purpose: string
}

export interface MeasurementRow {
  id: string
  recordedAt: string
  assetId: string
  equipmentType: string
  voltageV: number | null
  currentA: number | null
  powerKw: number | null
  powerFactor: number | null
  frequencyHz: number | null
  energyKwh: number | null
  clampCurrentA: number | null
  nameplateCurrentA: number | null
  note: string
}

export interface EvaluatedMeasurement {
  clampDiffPct: number | null
  voltageCheck: 'OK' | 'ABNORMAL' | null
  frequencyCheck: 'OK' | 'ABNORMAL' | null
  currentCheck: 'OK' | 'MELEBIHI NAMEPLATE' | null
  clampDiffCheck: 'OK' | 'DI LUAR TOLERANSI' | null
  hasIssue: boolean
}

export interface PhotoSlotDef {
  id: string
  category: string
  required: boolean
}

export interface PhotoEntry {
  slotId: string
  fileName: string | null
  mimeType: string | null
  caption: string
  takenAt: string
  attached: boolean
}

export interface SignOffInfo {
  officerName: string
  storeTeamName: string
  signedDate: string
}

export interface ChecklistPayload {
  info: ChecklistGeneralInfo
  equipmentChecks: CheckAnswer[]
  iotChecks: CheckAnswer[]
  verificationChecks: CheckAnswer[]
  installDocs: DocRow[]
  removalDocs: DocRow[]
  findingsNote: string
  signOff: SignOffInfo
  measurements: MeasurementRow[]
  photos: PhotoEntry[]
  tolerances: ToleranceConfig
}

export interface ChecklistRecord extends ChecklistPayload {
  id: string
  createdAt: string
  updatedAt: string
  createdBy: string
  updatedBy: string
}

export interface ChecklistSummary {
  totalChecks: number
  answeredChecks: number
  okChecks: number
  notOkChecks: number
  naChecks: number
  requiredPhotosAttached: number
  requiredPhotosTotal: number
  optionalPhotosAttached: number
  measurementCount: number
  abnormalMeasurements: number
  status: 'complete' | 'issues' | 'draft'
}

export const EQUIPMENT_CHECKS: readonly CheckDefinition[] = [
  { id: 'eq-nameplate', label: 'Nameplate terbaca dan datanya tercatat' },
  { id: 'eq-abnormal', label: 'Tidak ada bunyi, bau, atau panas yang abnormal' },
  { id: 'eq-wiring', label: 'Kabel dan terminal tidak terkelupas atau longgar' },
  { id: 'eq-alarm', label: 'Tidak ada alarm atau error pada equipment' },
  { id: 'eq-physical', label: 'Kondisi fisik dan kebersihan wajar' },
]

export const IOT_CHECKS: readonly CheckDefinition[] = [
  { id: 'iot-model', label: 'Model dan serial number Energy Meter' },
  { id: 'iot-ct', label: 'Rating CT sesuai, arah / polaritas CT benar' },
  { id: 'iot-mount', label: 'Penempatan dan pemasangan alat aman' },
  { id: 'iot-wifi', label: 'Koneksi (WiFi) online dan sinyal cukup' },
  { id: 'iot-clock', label: 'Jam device tersinkron dan interval data sudah diatur' },
  { id: 'iot-dashboard', label: 'Data masuk ke dashboard' },
  { id: 'iot-named', label: 'Perangkat sudah diberi nama pada dashboard' },
]

export const VERIFICATION_CHECKS: readonly CheckDefinition[] = [
  { id: 'ver-voltage', label: 'Tegangan dalam rentang normal (±10% dari 220 / 380 V)' },
  { id: 'ver-freq', label: 'Frekuensi sekitar 50 Hz' },
  { id: 'ver-current', label: 'Arus normal' },
  { id: 'ver-pf', label: 'Power factor wajar' },
]

export const INSTALL_DOCS: readonly CheckDefinition[] = [
  { id: 'inst-meter', label: 'Pemasangan Energy Meter' },
  { id: 'inst-id', label: 'Id Equipment' },
  { id: 'inst-extra', label: 'Dokumentasi tambahan' },
]

export const REMOVAL_DOCS: readonly CheckDefinition[] = [
  { id: 'rem-meter', label: 'Pelepasan Energy Meter' },
  { id: 'rem-id', label: 'Id Equipment' },
  { id: 'rem-extra', label: 'Dokumentasi tambahan' },
]

export const PHOTO_SLOTS: readonly PhotoSlotDef[] = [
  { id: 'equip-before', category: 'Equipment secara keseluruhan (sebelum pemasangan)', required: true },
  { id: 'nameplate', category: 'Nameplate equipment (terbaca jelas)', required: true },
  { id: 'wiring-before', category: 'Kondisi kabel dan terminal sebelum pemasangan', required: true },
  { id: 'panel-grounding', category: 'Panel / MCB dan grounding', required: true },
  { id: 'iot-installed', category: 'Perangkat IoT terpasang (wiring dan CT)', required: true },
  { id: 'iot-label', category: 'Label perangkat IoT (model / serial number)', required: true },
  { id: 'clamp-meter', category: 'Layar clamp meter / alat ukur pembanding saat pengukuran', required: true },
  { id: 'dashboard-data', category: 'Tampilan dashboard / platform: data sudah masuk', required: true },
  { id: 'final-condition', category: 'Kondisi akhir setelah terpasang (enclosure tertutup, area rapi)', required: true },
  { id: 'findings', category: 'Temuan / abnormalitas (jika ada)', required: false },
  { id: 'extra-1', category: 'Foto tambahan 1', required: false },
  { id: 'extra-2', category: 'Foto tambahan 2', required: false },
]

export const DEFAULT_TOLERANCES: ToleranceConfig = {
  nominalVoltageV: 220,
  voltageTolerancePct: 10,
  nominalFrequencyHz: 50,
  frequencyToleranceHz: 1,
  clampDiffTolerancePct: 5,
}

export const DEFAULT_MASTER_LIST: MasterListSettings = {
  equipmentTypes: [
    'AC',
    'Chiller',
    'Freezer',
    'Showcase / Chiller Display',
    'Pompa',
    'Panel Listrik',
    'Lampu / Penerangan',
    'Kompresor',
    'Lainnya',
  ],
  locationTypes: ['Toko', 'DC (Distribution Center)', 'Kantor Cabang', 'Lainnya'],
  officers: [],
  photoCategories: PHOTO_SLOTS.map((slot) => slot.category),
  tolerances: { ...DEFAULT_TOLERANCES },
}

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024
const CHECKLIST_ID_PATTERN = /^[a-zA-Z0-9_-]{8,64}$/
const PHOTO_SLOT_SET = new Set(PHOTO_SLOTS.map((s) => s.id))
const STATUS_SET = new Set<CheckStatus>(['', 'ok', 'not_ok', 'na'])

export function isChecklistId(value: unknown): value is string {
  return typeof value === 'string' && CHECKLIST_ID_PATTERN.test(value)
}

export function isPhotoSlotId(value: unknown): value is string {
  return typeof value === 'string' && PHOTO_SLOT_SET.has(value)
}

// Inspects file magic bytes instead of trusting Content-Type or extensions.
export function detectImageType(bytes: Uint8Array): { ext: 'jpg' | 'png' | 'webp'; mime: string } | null {
  if (bytes.length < 4) return null
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' }
  }
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return { ext: 'png', mime: 'image/png' }
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { ext: 'webp', mime: 'image/webp' }
  }
  return null
}

export function createEmptyChecklist(today: string, tolerances: ToleranceConfig = DEFAULT_TOLERANCES): ChecklistPayload {
  return {
    info: {
      locationType: 'Toko',
      locationName: '',
      storeCode: '',
      deviceId: '',
      measurementDate: today,
      startTime: '',
      duration: '7 x 24 Jam',
      equipmentType: '',
      equipmentName: '',
      equipmentId: '',
      nameplatePowerW: null,
      nameplateCurrentA: null,
      officerName: '',
      purpose: 'Pengukuran konsumsi energi equipment',
    },
    equipmentChecks: EQUIPMENT_CHECKS.map((d) => ({ id: d.id, label: d.label, status: '', note: '' })),
    iotChecks: IOT_CHECKS.map((d) => ({ id: d.id, label: d.label, status: '', note: '' })),
    verificationChecks: VERIFICATION_CHECKS.map((d) => ({ id: d.id, label: d.label, status: '', note: '' })),
    installDocs: INSTALL_DOCS.map((d) => ({ id: d.id, label: d.label, status: '', note: '' })),
    removalDocs: REMOVAL_DOCS.map((d) => ({ id: d.id, label: d.label, status: '', note: '' })),
    findingsNote: '',
    signOff: {
      officerName: '',
      storeTeamName: '',
      signedDate: today,
    },
    measurements: [],
    photos: PHOTO_SLOTS.map((slot) => ({
      slotId: slot.id,
      fileName: null,
      mimeType: null,
      caption: '',
      takenAt: '',
      attached: false,
    })),
    tolerances: { ...tolerances },
  }
}

export function evaluateMeasurementRow(row: MeasurementRow, tol: ToleranceConfig): EvaluatedMeasurement {
  const clampDiffPct =
    row.currentA !== null && row.clampCurrentA !== null && row.clampCurrentA !== 0
      ? Math.round(((row.currentA - row.clampCurrentA) / row.clampCurrentA) * 10000) / 100
      : null

  const voltageCheck =
    row.voltageV === null || tol.nominalVoltageV <= 0
      ? null
      : Math.abs(row.voltageV - tol.nominalVoltageV) / tol.nominalVoltageV <= tol.voltageTolerancePct / 100
        ? 'OK'
        : 'ABNORMAL'

  const frequencyCheck =
    row.frequencyHz === null
      ? null
      : Math.abs(row.frequencyHz - tol.nominalFrequencyHz) <= tol.frequencyToleranceHz
        ? 'OK'
        : 'ABNORMAL'

  const currentCheck =
    row.currentA === null || row.nameplateCurrentA === null
      ? null
      : row.currentA <= row.nameplateCurrentA
        ? 'OK'
        : 'MELEBIHI NAMEPLATE'

  const clampDiffCheck =
    clampDiffPct === null
      ? null
      : Math.abs(clampDiffPct) <= tol.clampDiffTolerancePct
        ? 'OK'
        : 'DI LUAR TOLERANSI'

  const hasIssue =
    voltageCheck === 'ABNORMAL' ||
    frequencyCheck === 'ABNORMAL' ||
    currentCheck === 'MELEBIHI NAMEPLATE' ||
    clampDiffCheck === 'DI LUAR TOLERANSI'

  return { clampDiffPct, voltageCheck, frequencyCheck, currentCheck, clampDiffCheck, hasIssue }
}

export function summarizeChecklist(item: ChecklistPayload): ChecklistSummary {
  const allChecks = [...item.equipmentChecks, ...item.iotChecks, ...item.verificationChecks]
  const okChecks = allChecks.filter((c) => c.status === 'ok').length
  const notOkChecks = allChecks.filter((c) => c.status === 'not_ok').length
  const naChecks = allChecks.filter((c) => c.status === 'na').length
  const answeredChecks = okChecks + notOkChecks + naChecks

  const photoMap = new Map(item.photos.map((p) => [p.slotId, p]))
  let requiredPhotosAttached = 0
  let optionalPhotosAttached = 0
  for (const slot of PHOTO_SLOTS) {
    const entry = photoMap.get(slot.id)
    const isAttached = Boolean(entry?.attached || entry?.fileName)
    if (!isAttached) continue
    if (slot.required) requiredPhotosAttached++
    else optionalPhotosAttached++
  }

  const requiredPhotosTotal = PHOTO_SLOTS.filter((s) => s.required).length
  const abnormalMeasurements = item.measurements.filter(
    (row) => evaluateMeasurementRow(row, item.tolerances).hasIssue
  ).length

  let status: ChecklistSummary['status'] = 'draft'
  if (notOkChecks > 0 || abnormalMeasurements > 0) status = 'issues'
  else if (answeredChecks === allChecks.length && requiredPhotosAttached === requiredPhotosTotal) status = 'complete'

  return {
    totalChecks: allChecks.length,
    answeredChecks,
    okChecks,
    notOkChecks,
    naChecks,
    requiredPhotosAttached,
    requiredPhotosTotal,
    optionalPhotosAttached,
    measurementCount: item.measurements.length,
    abnormalMeasurements,
    status,
  }
}

export function isChecklistVisible(
  item: { info: { deviceId: string; storeCode: string }; equipment?: { iotDeviceId: string }[] },
  scope: AccessScope,
  allowedStoreCodes: ReadonlySet<string>
): boolean {
  if (scope.kind === 'all') return true
  if (scope.kind === 'none') return false
  if (item.info.deviceId && scope.deviceIds.includes(item.info.deviceId)) return true
  if (item.equipment?.some((e) => e.iotDeviceId && scope.deviceIds.includes(e.iotDeviceId))) return true
  const code = item.info.storeCode.trim().toUpperCase()
  return Boolean(code && allowedStoreCodes.has(code))
}

export function cleanString(value: unknown, maxLen: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : ''
}

export function cleanNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null
  const num = typeof value === 'number' ? value : Number(String(value).replace(',', '.'))
  return Number.isFinite(num) ? num : null
}

export function cleanStatus(value: unknown): CheckStatus {
  return typeof value === 'string' && STATUS_SET.has(value as CheckStatus) ? (value as CheckStatus) : ''
}

function normalizeChecks(raw: unknown, defs: readonly CheckDefinition[]): CheckAnswer[] {
  const byId = new Map<string, Record<string, unknown>>()
  if (Array.isArray(raw)) {
    for (const entry of raw) {
      if (entry && typeof entry === 'object' && typeof (entry as Record<string, unknown>).id === 'string') {
        byId.set(String((entry as Record<string, unknown>).id), entry as Record<string, unknown>)
      }
    }
  }
  return defs.map((def) => {
    const found = byId.get(def.id)
    return {
      id: def.id,
      label: def.label,
      status: cleanStatus(found?.status),
      note: cleanString(found?.note, 300),
    }
  })
}

function normalizeDocs(raw: unknown, defs: readonly CheckDefinition[]): DocRow[] {
  const byId = new Map<string, Record<string, unknown>>()
  if (Array.isArray(raw)) {
    for (const entry of raw) {
      if (entry && typeof entry === 'object' && typeof (entry as Record<string, unknown>).id === 'string') {
        byId.set(String((entry as Record<string, unknown>).id), entry as Record<string, unknown>)
      }
    }
  }
  return defs.map((def) => {
    const found = byId.get(def.id)
    return {
      id: def.id,
      label: cleanString(found?.label, 120) || def.label,
      status: cleanStatus(found?.status),
      note: cleanString(found?.note, 300),
    }
  })
}

export function parseTolerances(raw: unknown): { ok: true; value: ToleranceConfig } | { ok: false; error: string } {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const nominalVoltageV = cleanNumber(obj.nominalVoltageV) ?? DEFAULT_TOLERANCES.nominalVoltageV
  const voltageTolerancePct = cleanNumber(obj.voltageTolerancePct) ?? DEFAULT_TOLERANCES.voltageTolerancePct
  const nominalFrequencyHz = cleanNumber(obj.nominalFrequencyHz) ?? DEFAULT_TOLERANCES.nominalFrequencyHz
  const frequencyToleranceHz = cleanNumber(obj.frequencyToleranceHz) ?? DEFAULT_TOLERANCES.frequencyToleranceHz
  const clampDiffTolerancePct = cleanNumber(obj.clampDiffTolerancePct) ?? DEFAULT_TOLERANCES.clampDiffTolerancePct

  if (nominalVoltageV <= 0 || nominalVoltageV > 1000) return { ok: false, error: 'Tegangan nominal harus antara 1 dan 1000 V.' }
  if (voltageTolerancePct < 0 || voltageTolerancePct > 50) return { ok: false, error: 'Toleransi tegangan harus antara 0% dan 50%.' }
  if (nominalFrequencyHz <= 0 || nominalFrequencyHz > 100) return { ok: false, error: 'Frekuensi nominal tidak valid.' }
  if (frequencyToleranceHz < 0 || frequencyToleranceHz > 10) return { ok: false, error: 'Toleransi frekuensi tidak valid.' }
  if (clampDiffTolerancePct < 0 || clampDiffTolerancePct > 50) return { ok: false, error: 'Toleransi selisih clamp meter harus antara 0% dan 50%.' }

  return {
    ok: true,
    value: {
      nominalVoltageV,
      voltageTolerancePct,
      nominalFrequencyHz,
      frequencyToleranceHz,
      clampDiffTolerancePct,
    },
  }
}

export function normalizeMeasurements(raw: unknown): MeasurementRow[] {
  const measurements: MeasurementRow[] = []
  if (!Array.isArray(raw)) return measurements
  for (const item of raw.slice(0, 100)) {
    if (!item || typeof item !== 'object') continue
    const m = item as Record<string, unknown>
    measurements.push({
      id: cleanString(m.id, 64) || `row-${measurements.length + 1}`,
      recordedAt: cleanString(m.recordedAt, 40),
      assetId: cleanString(m.assetId, 80),
      equipmentType: cleanString(m.equipmentType, 80),
      voltageV: cleanNumber(m.voltageV),
      currentA: cleanNumber(m.currentA),
      powerKw: cleanNumber(m.powerKw),
      powerFactor: cleanNumber(m.powerFactor),
      frequencyHz: cleanNumber(m.frequencyHz),
      energyKwh: cleanNumber(m.energyKwh),
      clampCurrentA: cleanNumber(m.clampCurrentA),
      nameplateCurrentA: cleanNumber(m.nameplateCurrentA),
      note: cleanString(m.note, 240),
    })
  }
  return measurements
}

export function normalizePhotos(raw: unknown, existingPhotos?: PhotoEntry[]): PhotoEntry[] {
  const rawPhotoMap = new Map<string, Record<string, unknown>>()
  if (Array.isArray(raw)) {
    for (const p of raw) {
      if (p && typeof p === 'object' && typeof (p as Record<string, unknown>).slotId === 'string') {
        rawPhotoMap.set(String((p as Record<string, unknown>).slotId), p as Record<string, unknown>)
      }
    }
  }
  const existingPhotoMap = new Map((existingPhotos ?? []).map((p) => [p.slotId, p]))

  // Server-managed fileName and mimeType are preserved from disk; clients only update metadata.
  return PHOTO_SLOTS.map((slot) => {
    const incoming = rawPhotoMap.get(slot.id)
    const saved = existingPhotoMap.get(slot.id)
    const fileName = saved?.fileName ?? null
    const mimeType = saved?.mimeType ?? null
    return {
      slotId: slot.id,
      fileName,
      mimeType,
      caption: cleanString(incoming?.caption, 240),
      takenAt: cleanString(incoming?.takenAt, 40),
      attached: Boolean(fileName || incoming?.attached === true),
    }
  })
}

export function parseChecklistInput(
  raw: unknown,
  existingPhotos?: PhotoEntry[]
): { ok: true; value: ChecklistPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') return { ok: false, error: 'Data checklist tidak valid.' }
  const obj = raw as Record<string, unknown>
  const rawInfo = obj.info && typeof obj.info === 'object' ? (obj.info as Record<string, unknown>) : {}

  const locationName = cleanString(rawInfo.locationName, 160)
  if (!locationName) return { ok: false, error: 'Nama lokasi wajib diisi.' }

  const tol = parseTolerances(obj.tolerances)
  if (!tol.ok) return tol

  const measurements = normalizeMeasurements(obj.measurements)

  const photos = normalizePhotos(obj.photos, existingPhotos)

  const rawSign = obj.signOff && typeof obj.signOff === 'object' ? (obj.signOff as Record<string, unknown>) : {}

  return {
    ok: true,
    value: {
      info: {
        locationType: cleanString(rawInfo.locationType, 80) || 'Toko',
        locationName,
        storeCode: cleanString(rawInfo.storeCode, 32).toUpperCase(),
        deviceId: cleanString(rawInfo.deviceId, 64),
        measurementDate: cleanString(rawInfo.measurementDate, 20),
        startTime: cleanString(rawInfo.startTime, 20),
        duration: cleanString(rawInfo.duration, 60),
        equipmentType: cleanString(rawInfo.equipmentType, 80),
        equipmentName: cleanString(rawInfo.equipmentName, 140),
        equipmentId: cleanString(rawInfo.equipmentId, 80),
        nameplatePowerW: cleanNumber(rawInfo.nameplatePowerW),
        nameplateCurrentA: cleanNumber(rawInfo.nameplateCurrentA),
        officerName: cleanString(rawInfo.officerName, 140),
        purpose: cleanString(rawInfo.purpose, 240),
      },
      equipmentChecks: normalizeChecks(obj.equipmentChecks, EQUIPMENT_CHECKS),
      iotChecks: normalizeChecks(obj.iotChecks, IOT_CHECKS),
      verificationChecks: normalizeChecks(obj.verificationChecks, VERIFICATION_CHECKS),
      installDocs: normalizeDocs(obj.installDocs, INSTALL_DOCS),
      removalDocs: normalizeDocs(obj.removalDocs, REMOVAL_DOCS),
      findingsNote: cleanString(obj.findingsNote, 2000),
      signOff: {
        officerName: cleanString(rawSign.officerName, 140),
        storeTeamName: cleanString(rawSign.storeTeamName, 140),
        signedDate: cleanString(rawSign.signedDate, 20),
      },
      measurements,
      photos,
      tolerances: tol.value,
    },
  }
}

function cleanStringList(raw: unknown, maxItems: number): string[] {
  if (!Array.isArray(raw)) return []
  const seen = new Set<string>()
  const out: string[] = []
  for (const item of raw) {
    const text = cleanString(item, 80)
    if (!text) continue
    const key = text.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(text)
    if (out.length >= maxItems) break
  }
  return out
}

export function parseMasterList(raw: unknown): { ok: true; value: MasterListSettings } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') return { ok: false, error: 'Data Master List tidak valid.' }
  const obj = raw as Record<string, unknown>
  const equipmentTypes = cleanStringList(obj.equipmentTypes, 50)
  const locationTypes = cleanStringList(obj.locationTypes, 20)
  const officers = cleanStringList(obj.officers, 100)
  const photoCategories = Array.isArray(obj.photoCategories)
    ? cleanStringList(obj.photoCategories, 50)
    : [...DEFAULT_MASTER_LIST.photoCategories]
  if (equipmentTypes.length === 0) return { ok: false, error: 'Minimal satu jenis equipment harus tersedia.' }
  if (locationTypes.length === 0) return { ok: false, error: 'Minimal satu tipe lokasi harus tersedia.' }
  const tol = parseTolerances(obj.tolerances)
  if (!tol.ok) return tol
  return {
    ok: true,
    value: { equipmentTypes, locationTypes, officers, photoCategories, tolerances: tol.value },
  }
}

export function statusLabel(status: CheckStatus): string {
  if (status === 'ok') return 'OK'
  if (status === 'not_ok') return 'Not OK'
  if (status === 'na') return 'N/A'
  return ''
}

export function buildChecklistSheets(item: ChecklistPayload, master: MasterListSettings): Sheet[] {
  const formRows: CellValue[][] = [
    ['FORM CHECKLIST PENGUKURAN ENERGI IoT'],
    [],
    ['A. INFORMASI UMUM'],
    ['Tipe lokasi', item.info.locationType],
    ['Nama lokasi (toko / DC / cabang)', item.info.locationName],
    ['Kode toko', item.info.storeCode || '-'],
    ['Perangkat IoT', item.info.deviceId || '-'],
    ['Tanggal pengukuran', item.info.measurementDate || '-'],
    ['Jam mulai', item.info.startTime || '-'],
    ['Lama pengukuran', item.info.duration || '-'],
    ['Jenis equipment', item.info.equipmentType || '-'],
    ['Nama equipment', item.info.equipmentName || '-'],
    ['Id Equipment', item.info.equipmentId || '-'],
    ['Kapasitas nameplate (W)', item.info.nameplatePowerW],
    ['Arus nameplate (A)', item.info.nameplateCurrentA],
    ['Nama petugas', item.info.officerName || '-'],
    ['Tujuan & rencana durasi pengukuran', item.info.purpose || '-'],
    [],
    ['B. KONDISI EQUIPMENT'],
    ['No', 'Item pemeriksaan', 'Status', 'Keterangan'],
    ...item.equipmentChecks.map((c, i) => [i + 1, c.label, statusLabel(c.status), c.note]),
    [],
    ['C. PERANGKAT IoT'],
    ['No', 'Item pemeriksaan', 'Status', 'Keterangan'],
    ...item.iotChecks.map((c, i) => [i + 1, c.label, statusLabel(c.status), c.note]),
    [],
    ['D. VERIFIKASI PENGUKURAN'],
    ['No', 'Item pemeriksaan', 'Status', 'Keterangan'],
    ...item.verificationChecks.map((c, i) => [i + 1, c.label, statusLabel(c.status), c.note]),
    [],
    ['E. DOKUMENTASI PEMASANGAN'],
    ['No', 'Dokumentasi', 'Status', 'Keterangan'],
    ...item.installDocs.map((d, i) => [i + 1, d.label, statusLabel(d.status), d.note]),
    [],
    ['F. DOKUMENTASI PELEPASAN ALAT'],
    ['No', 'Dokumentasi', 'Status', 'Keterangan'],
    ...item.removalDocs.map((d, i) => [i + 1, d.label, statusLabel(d.status), d.note]),
    [],
    ['CATATAN TEMUAN & TINDAK LANJUT'],
    [item.findingsNote || '-'],
    [],
    ['PENGESAHAN'],
    ['Petugas Pengukur', item.signOff.officerName || '-'],
    ['Tim Toko', item.signOff.storeTeamName || '-'],
    ['Tanggal Pengesahan', item.signOff.signedDate || '-'],
  ]

  const measurementRows: CellValue[][] = [
    ['DATA PENGUKURAN & PERBANDINGAN DENGAN ALAT UKUR PEMBANDING'],
    [
      `Parameter toleransi: Tegangan ${item.tolerances.nominalVoltageV} V (±${item.tolerances.voltageTolerancePct}%), Frekuensi ${item.tolerances.nominalFrequencyHz} Hz (±${item.tolerances.frequencyToleranceHz} Hz), Selisih Clamp (±${item.tolerances.clampDiffTolerancePct}%)`,
    ],
    [],
    [
      'No',
      'Tanggal & Jam',
      'ID Asset',
      'Jenis Equipment',
      'Tegangan IoT (V)',
      'Arus IoT (A)',
      'Daya IoT (kW)',
      'Power Factor',
      'Frekuensi (Hz)',
      'Energi (kWh)',
      'Arus Clamp Meter (A)',
      'Arus Nameplate (A)',
      'Selisih Arus IoT vs Clamp (%)',
      'Cek Tegangan',
      'Cek Frekuensi',
      'Cek Arus <= Nameplate',
      'Cek Selisih IoT vs Clamp',
      'Keterangan',
    ],
    ...item.measurements.map((row, idx) => {
      const ev = evaluateMeasurementRow(row, item.tolerances)
      return [
        idx + 1,
        row.recordedAt,
        row.assetId,
        row.equipmentType,
        row.voltageV,
        row.currentA,
        row.powerKw,
        row.powerFactor,
        row.frequencyHz,
        row.energyKwh,
        row.clampCurrentA,
        row.nameplateCurrentA,
        ev.clampDiffPct,
        ev.voltageCheck ?? '',
        ev.frequencyCheck ?? '',
        ev.currentCheck ?? '',
        ev.clampDiffCheck ?? '',
        row.note,
      ]
    }),
  ]

  const summary = summarizeChecklist(item)
  const photoMap = new Map(item.photos.map((p) => [p.slotId, p]))
  const photoRows: CellValue[][] = [
    ['LAMPIRAN FOTO DOKUMENTASI'],
    ['Foto wajib terlampir', `${summary.requiredPhotosAttached} dari ${summary.requiredPhotosTotal} foto`],
    [],
    ['No', 'Kategori foto', 'File Foto', 'Keterangan / waktu ambil', 'Wajib', 'Terlampir?'],
    ...PHOTO_SLOTS.map((slot, idx) => {
      const entry = photoMap.get(slot.id)
      const isAttached = Boolean(entry?.attached || entry?.fileName)
      const note = [entry?.caption, entry?.takenAt].filter(Boolean).join(' | ')
      return [
        idx + 1,
        slot.category,
        entry?.fileName ?? '-',
        note || '-',
        slot.required ? 'Ya' : 'Tidak',
        isAttached ? 'Ya' : 'Tidak',
      ]
    }),
  ]

  const maxListLen = Math.max(master.equipmentTypes.length, master.locationTypes.length, master.officers.length, 5)
  const toleranceEntries: [string, number][] = [
    ['Tegangan nominal (V)', item.tolerances.nominalVoltageV],
    ['Toleransi tegangan (±%)', item.tolerances.voltageTolerancePct],
    ['Frekuensi nominal (Hz)', item.tolerances.nominalFrequencyHz],
    ['Toleransi frekuensi (±Hz)', item.tolerances.frequencyToleranceHz],
    ['Toleransi selisih IoT vs clamp meter (±%)', item.tolerances.clampDiffTolerancePct],
  ]

  const masterRows: CellValue[][] = [
    ['MASTER LIST & PARAMETER'],
    [],
    ['Jenis Equipment', 'Tipe Lokasi', 'Nama Petugas', '', 'Parameter Toleransi', 'Nilai'],
    ...Array.from({ length: maxListLen }, (_, i): CellValue[] => [
      master.equipmentTypes[i] ?? '',
      master.locationTypes[i] ?? '',
      master.officers[i] ?? '',
      '',
      toleranceEntries[i]?.[0] ?? '',
      toleranceEntries[i]?.[1] ?? null,
    ]),
  ]

  return [
    { name: 'Form Checklist', rows: formRows },
    { name: 'Data Pengukuran', rows: measurementRows, headerRow: 3 },
    { name: 'Lampiran Foto', rows: photoRows, headerRow: 3 },
    { name: 'Master List', rows: masterRows, headerRow: 2 },
  ]
}
