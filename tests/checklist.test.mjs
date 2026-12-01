import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  DEFAULT_MASTER_LIST,
  EQUIPMENT_CHECKS,
  IOT_CHECKS,
  VERIFICATION_CHECKS,
  PHOTO_SLOTS,
  createEmptyChecklist,
  evaluateMeasurementRow,
  summarizeChecklist,
  parseChecklistInput,
  parseMasterList,
  isChecklistVisible,
  isChecklistId,
  isPhotoSlotId,
  detectImageType,
  buildChecklistSheets,
} from '../lib/checklist.ts'

test('standard item definitions match the 4 Excel sheets', () => {
  assert.equal(EQUIPMENT_CHECKS.length, 5)
  assert.equal(IOT_CHECKS.length, 7)
  assert.equal(VERIFICATION_CHECKS.length, 4)
  assert.equal(PHOTO_SLOTS.length, 12)
  assert.equal(PHOTO_SLOTS.filter((s) => s.required).length, 9)
  assert.equal(DEFAULT_MASTER_LIST.equipmentTypes.length, 9)
  assert.equal(DEFAULT_MASTER_LIST.locationTypes.length, 4)
})

test('evaluateMeasurementRow computes clamp diff and all 4 tolerance checks', () => {
  const tol = DEFAULT_MASTER_LIST.tolerances
  const okRow = evaluateMeasurementRow(
    {
      id: 'm1',
      recordedAt: '2026-10-09T10:30',
      assetId: 'AC-001',
      equipmentType: 'AC',
      voltageV: 221.4,
      currentA: 8.2,
      powerKw: 1.62,
      powerFactor: 0.89,
      frequencyHz: 50,
      energyKwh: 12.35,
      clampCurrentA: 8,
      nameplateCurrentA: 9.5,
      note: '',
    },
    tol
  )
  assert.equal(okRow.clampDiffPct, 2.5)
  assert.equal(okRow.voltageCheck, 'OK')
  assert.equal(okRow.frequencyCheck, 'OK')
  assert.equal(okRow.currentCheck, 'OK')
  assert.equal(okRow.clampDiffCheck, 'OK')

  const badRow = evaluateMeasurementRow(
    {
      id: 'm2',
      recordedAt: '2026-10-09T11:00',
      assetId: 'CF-01',
      equipmentType: 'Freezer',
      voltageV: 250,
      currentA: 10.5,
      powerKw: 2.1,
      powerFactor: 0.47,
      frequencyHz: 48.2,
      energyKwh: 5,
      clampCurrentA: 9.0,
      nameplateCurrentA: 9.5,
      note: '',
    },
    tol
  )
  assert.equal(badRow.voltageCheck, 'ABNORMAL')
  assert.equal(badRow.frequencyCheck, 'ABNORMAL')
  assert.equal(badRow.currentCheck, 'MELEBIHI NAMEPLATE')
  assert.equal(badRow.clampDiffCheck, 'DI LUAR TOLERANSI')
})

test('evaluateMeasurementRow handles 380V 3-phase nominal and zero clamp meter safely', () => {
  const tol380 = { ...DEFAULT_MASTER_LIST.tolerances, nominalVoltageV: 380 }
  const row = evaluateMeasurementRow(
    {
      id: 'm3',
      recordedAt: '',
      assetId: '',
      equipmentType: '',
      voltageV: 385,
      currentA: 5,
      powerKw: null,
      powerFactor: null,
      frequencyHz: null,
      energyKwh: null,
      clampCurrentA: 0,
      nameplateCurrentA: null,
      note: '',
    },
    tol380
  )
  assert.equal(row.voltageCheck, 'OK')
  assert.equal(row.frequencyCheck, null)
  assert.equal(row.currentCheck, null)
  assert.equal(row.clampDiffPct, null)
  assert.equal(row.clampDiffCheck, null)
})

test('summarizeChecklist counts checked items, findings, abnormal rows, and required photos', () => {
  const draft = createEmptyChecklist('2026-12-01', DEFAULT_MASTER_LIST.tolerances)
  draft.equipmentChecks[0].status = 'ok'
  draft.iotChecks[0].status = 'ok'
  draft.verificationChecks[3].status = 'not_ok'
  draft.photos[0].attached = true
  draft.photos[1].fileName = 'nameplate.jpg'
  draft.photos[1].attached = true
  draft.photos[9].attached = true // optional slot should not count toward required 9
  draft.measurements.push({
    id: 'm1',
    recordedAt: '2026-12-01T10:00',
    assetId: 'CF-1',
    equipmentType: 'Freezer',
    voltageV: 180,
    currentA: 2,
    powerKw: 0.4,
    powerFactor: 0.9,
    frequencyHz: 50,
    energyKwh: 1.2,
    clampCurrentA: 2,
    nameplateCurrentA: 2.5,
    note: '',
  })

  const summary = summarizeChecklist(draft)
  assert.equal(summary.totalChecks, 16)
  assert.equal(summary.answeredChecks, 3)
  assert.equal(summary.notOkChecks, 1)
  assert.equal(summary.requiredPhotosAttached, 2)
  assert.equal(summary.requiredPhotosTotal, 9)
  assert.equal(summary.abnormalMeasurements, 1)
  assert.equal(summary.status, 'issues')
})

test('parseChecklistInput validates required locationName and normalizes fields', () => {
  const emptyRes = parseChecklistInput({ info: { locationName: '   ' } })
  assert.equal(emptyRes.ok, false)

  const okRes = parseChecklistInput({
    info: {
      locationType: 'Toko',
      locationName: 'KG13 - Toko Rasuna Said 38',
      storeCode: 'kg13',
      deviceId: 'EM-0011',
      measurementDate: '2026-10-09',
      startTime: '15:00',
      duration: '7 x 24 Jam',
      equipmentType: 'Freezer',
      equipmentName: 'Chest Freezer CF 460',
      equipmentId: 'SKG13/2603/132',
      nameplatePowerW: 165,
      nameplateCurrentA: 1.5,
      officerName: 'Dicky & Amel',
      purpose: 'Pengukuran konsumsi energi',
    },
    tolerances: { nominalVoltageV: 220, voltageTolerancePct: 10, nominalFrequencyHz: 50, frequencyToleranceHz: 1, clampDiffTolerancePct: 5 },
  })
  assert.equal(okRes.ok, true)
  if (okRes.ok) {
    assert.equal(okRes.value.info.storeCode, 'KG13')
    assert.equal(okRes.value.equipmentChecks.length, 5)
    assert.equal(okRes.value.photos.length, 12)
  }
})

test('parseMasterList validates lists and tolerance bounds', () => {
  const valid = parseMasterList({
    equipmentTypes: ['AC', 'AC', ' Chiller '],
    locationTypes: ['Toko'],
    officers: ['Dicky', 'Amel'],
    tolerances: {
      nominalVoltageV: 380,
      voltageTolerancePct: 10,
      nominalFrequencyHz: 50,
      frequencyToleranceHz: 1,
      clampDiffTolerancePct: 5,
    },
  })
  assert.equal(valid.ok, true)
  if (valid.ok) {
    assert.deepEqual(valid.value.equipmentTypes, ['AC', 'Chiller'])
    assert.equal(valid.value.tolerances.nominalVoltageV, 380)
  }

  const invalid = parseMasterList({
    equipmentTypes: [],
    locationTypes: ['Toko'],
    officers: [],
    tolerances: { nominalVoltageV: 0, voltageTolerancePct: 10, nominalFrequencyHz: 50, frequencyToleranceHz: 1, clampDiffTolerancePct: 5 },
  })
  assert.equal(invalid.ok, false)
})

test('isChecklistVisible enforces GS device and store scope', () => {
  const item = createEmptyChecklist('2026-12-01', DEFAULT_MASTER_LIST.tolerances)
  item.info.deviceId = 'EM-0010'
  item.info.storeCode = '2JC2'

  assert.equal(isChecklistVisible(item, { kind: 'all' }, new Set()), true)
  assert.equal(isChecklistVisible(item, { kind: 'none' }, new Set()), false)
  assert.equal(isChecklistVisible(item, { kind: 'devices', deviceIds: ['EM-0010'] }, new Set()), true)
  assert.equal(isChecklistVisible(item, { kind: 'devices', deviceIds: ['EM-9999'] }, new Set(['2JC2'])), true)
  assert.equal(isChecklistVisible(item, { kind: 'devices', deviceIds: ['EM-9999'] }, new Set(['TF67'])), false)
})

test('isChecklistId, isPhotoSlotId, and detectImageType reject traversal and invalid formats', () => {
  assert.equal(isChecklistId('550e8400-e29b-41d4-a716-446655440000'), true)
  assert.equal(isChecklistId('../secret'), false)
  assert.equal(isChecklistId(''), false)

  assert.equal(isPhotoSlotId('nameplate'), true)
  assert.equal(isPhotoSlotId('../evil'), false)

  assert.deepEqual(detectImageType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00])), { ext: 'jpg', mime: 'image/jpeg' })
  assert.deepEqual(detectImageType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])), { ext: 'png', mime: 'image/png' })
  assert.deepEqual(
    detectImageType(new Uint8Array([0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50])),
    { ext: 'webp', mime: 'image/webp' }
  )
  assert.equal(detectImageType(new Uint8Array([0x3c, 0x73, 0x76, 0x67])), null)
})

test('buildChecklistSheets outputs all 4 structured Excel sheets', () => {
  const item = createEmptyChecklist('2026-10-09', DEFAULT_MASTER_LIST.tolerances)
  item.info.locationName = 'KG13 - Toko Rasuna Said 38'
  item.measurements.push({
    id: 'm1',
    recordedAt: '2026-10-09 10:30',
    assetId: 'AC-001',
    equipmentType: 'AC',
    voltageV: 221.4,
    currentA: 8.2,
    powerKw: 1.62,
    powerFactor: 0.89,
    frequencyHz: 50,
    energyKwh: 12.35,
    clampCurrentA: 8,
    nameplateCurrentA: 9.5,
    note: 'Normal',
  })

  const sheets = buildChecklistSheets(item, DEFAULT_MASTER_LIST)
  assert.deepEqual(
    sheets.map((s) => s.name),
    ['Form Checklist', 'Data Pengukuran', 'Lampiran Foto', 'Master List']
  )
  assert.equal(sheets[1].rows[sheets[1].headerRow + 1][13], 'OK')
})
