import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createEmptyChecklist, isChecklistVisible } from '../lib/checklist.ts'
import {
  autofillIotChecks,
  canStartRemoval,
  createAttachment,
  createEquipmentEntry,
  createEquipmentForm,
  equipmentTableRows,
  formState,
  isItemPhotoSlot,
  itemPhotoSlot,
  migrateLegacyChecklist,
  normalizeStoredRecord,
  withItemPhoto,
  getItemPhoto,
  parseItemPhotoSlot,
  parseStoreChecklistInput,
  summarizeStoreChecklist,
} from '../lib/checklist-equipment.ts'

function signed(name) {
  return { name, signedAt: '2026-12-02' }
}

function finish(form) {
  const answer = (c) => ({ ...c, status: 'ok' })
  return {
    ...form,
    equipmentChecks: form.equipmentChecks.map(answer),
    iotChecks: form.iotChecks.map(answer),
    verificationChecks: form.verificationChecks.map(answer),
    approval: { auditor: signed('Auditor A'), storeTeam: signed('Tim Toko B') },
  }
}

test('install form has verification checks, removal form does not', () => {
  const install = createEquipmentForm('install')
  const removal = createEquipmentForm('removal')
  assert.equal(install.equipmentChecks.length, 5)
  assert.equal(install.iotChecks.length, 7)
  assert.equal(install.verificationChecks.length, 4)
  assert.equal(removal.verificationChecks.length, 0)
  assert.ok(install.equipmentChecks.every((c) => c.photo.fileName === null))
})

test('item photo slot round trips and rejects unsafe values', () => {
  const slot = itemPhotoSlot('abc12345', 'install', 'eq-nameplate')
  assert.equal(slot, 'abc12345.install.eq-nameplate')
  assert.deepEqual(parseItemPhotoSlot(slot), { entryId: 'abc12345', kind: 'install', checkId: 'eq-nameplate' })
  assert.equal(isItemPhotoSlot(slot), true)
  assert.equal(isItemPhotoSlot('abc12345.install.ver-voltage'), false)
  assert.equal(isItemPhotoSlot('../x.install.eq-nameplate'), false)
  assert.equal(isItemPhotoSlot('abc12345.other.eq-nameplate'), false)
  assert.equal(isItemPhotoSlot('nameplate'), false)
})

test('a form is selesai only when every check is answered and both signatures exist', () => {
  const form = createEquipmentForm('install')
  assert.equal(formState(form), 'open')
  assert.equal(formState(finish(form)), 'selesai')
  const noTeam = finish(form)
  noTeam.approval.storeTeam = { name: '', signedAt: '' }
  assert.equal(formState(noTeam), 'open')
  const noDate = finish(form)
  noDate.approval.auditor = { name: 'Auditor A', signedAt: '' }
  assert.equal(formState(noDate), 'open')
  const unanswered = finish(form)
  unanswered.iotChecks[0].status = ''
  assert.equal(formState(unanswered), 'open')
})

test('removal can only start from a finished install form', () => {
  const entry = createEquipmentEntry('item0001')
  assert.equal(canStartRemoval(entry), false)
  entry.install = createEquipmentForm('install')
  assert.equal(canStartRemoval(entry), false)
  entry.install = finish(entry.install)
  assert.equal(canStartRemoval(entry), true)
})

test('autofillIotChecks fills model, serial and CT direction without overwriting user input', () => {
  const form = createEquipmentForm('install')
  const device = { id: 'CT-AABB', name: 'Panel Utama', model: 'PZEM-016', serial: 'SN123', ctRating: '100A/50mA', ctDirection: 'Searah beban' }
  const filled = autofillIotChecks(form, device)
  const model = filled.iotChecks.find((c) => c.id === 'iot-model')
  const ct = filled.iotChecks.find((c) => c.id === 'iot-ct')
  assert.equal(model.status, 'ok')
  assert.match(model.note, /PZEM-016/)
  assert.match(model.note, /SN123/)
  assert.equal(ct.status, 'ok')
  assert.match(ct.note, /100A\/50mA/)
  assert.match(ct.note, /Searah beban/)

  const touched = createEquipmentForm('install')
  touched.iotChecks[0] = { ...touched.iotChecks[0], status: 'not_ok', note: 'Serial rusak' }
  const kept = autofillIotChecks(touched, device)
  assert.equal(kept.iotChecks[0].status, 'not_ok')
  assert.equal(kept.iotChecks[0].note, 'Serial rusak')
})

test('autofillIotChecks leaves status empty when device data is incomplete', () => {
  const filled = autofillIotChecks(createEquipmentForm('install'), { id: 'CT-AABB', name: 'Panel', model: 'PZEM-016' })
  const model = filled.iotChecks.find((c) => c.id === 'iot-model')
  const ct = filled.iotChecks.find((c) => c.id === 'iot-ct')
  assert.equal(model.status, '')
  assert.match(model.note, /PZEM-016/)
  assert.equal(ct.status, '')
  assert.equal(ct.note, '')
})

test('migrateLegacyChecklist turns the single equipment record into one equipment entry', () => {
  const legacy = createEmptyChecklist('2026-12-01')
  legacy.info.locationName = 'KG13 - Toko Rasuna Said'
  legacy.info.storeCode = 'KG13'
  legacy.info.deviceId = 'CT-AABB'
  legacy.info.equipmentType = 'AC'
  legacy.info.equipmentName = 'AC Sales'
  legacy.info.equipmentId = 'AC-01'
  legacy.info.nameplatePowerW = 900
  legacy.info.duration = '7 x 24 Jam'
  legacy.equipmentChecks[0].status = 'ok'
  legacy.equipmentChecks[0].note = 'Terbaca'
  legacy.signOff = { officerName: 'Auditor A', storeTeamName: 'Tim Toko B', signedDate: '2026-12-01' }

  const next = migrateLegacyChecklist(legacy)
  assert.equal(next.version, 2)
  assert.equal(next.info.locationName, 'KG13 - Toko Rasuna Said')
  assert.equal(next.equipment.length, 1)
  const entry = next.equipment[0]
  assert.equal(entry.equipmentName, 'AC Sales')
  assert.equal(entry.iotDeviceId, 'CT-AABB')
  assert.equal(entry.duration, '7 x 24 Jam')
  assert.equal(entry.install.equipmentChecks[0].status, 'ok')
  assert.equal(entry.install.equipmentChecks[0].note, 'Terbaca')
  assert.equal(entry.install.approval.auditor.name, 'Auditor A')
  assert.equal(entry.install.approval.storeTeam.signedAt, '2026-12-01')
  assert.equal(entry.removal, null)
  assert.deepEqual(next.attachments, [])
})

test('migrateLegacyChecklist skips an empty equipment block', () => {
  const legacy = createEmptyChecklist('2026-12-01')
  legacy.info.locationName = 'DC Cakung'
  const next = migrateLegacyChecklist(legacy)
  assert.equal(next.equipment.length, 0)
})

test('parseStoreChecklistInput requires a location name', () => {
  const result = parseStoreChecklistInput({ info: {}, equipment: [] })
  assert.equal(result.ok, false)
})

test('parseStoreChecklistInput normalizes equipment and keeps ids unique', () => {
  const result = parseStoreChecklistInput({
    info: { locationName: ' Toko A ', storeCode: 'kg13' },
    equipment: [
      { id: 'item0001', equipmentType: 'AC', equipmentName: ' AC 1 ', nameplatePowerW: '900', install: null },
      { id: 'item0001', equipmentType: 'Freezer', equipmentName: 'Freezer 1' },
      { id: '../bad', equipmentName: 'Chiller' },
    ],
  })
  assert.equal(result.ok, true)
  const { equipment, info } = result.value
  assert.equal(info.locationName, 'Toko A')
  assert.equal(info.storeCode, 'KG13')
  assert.equal(equipment.length, 3)
  assert.equal(new Set(equipment.map((e) => e.id)).size, 3)
  assert.ok(equipment.every((e) => /^[a-zA-Z0-9]{6,32}$/.test(e.id)))
  assert.equal(equipment[0].equipmentName, 'AC 1')
  assert.equal(equipment[0].nameplatePowerW, 900)
  assert.equal(equipment[0].install, null)
})

test('parseStoreChecklistInput caps the equipment list', () => {
  const equipment = Array.from({ length: 80 }, (_, i) => ({ id: `item${String(i).padStart(4, '0')}`, equipmentName: `E${i}` }))
  const result = parseStoreChecklistInput({ info: { locationName: 'Toko A' }, equipment })
  assert.equal(result.ok, true)
  assert.equal(result.value.equipment.length, 50)
})

test('parseStoreChecklistInput rejects a removal form while install is not finished', () => {
  const result = parseStoreChecklistInput({
    info: { locationName: 'Toko A' },
    equipment: [{ id: 'item0001', equipmentName: 'AC', install: createEquipmentForm('install'), removal: createEquipmentForm('removal') }],
  })
  assert.equal(result.ok, false)
  assert.match(result.error, /pemasangan/i)
})

test('parseStoreChecklistInput keeps server-managed item photo files from the saved record', () => {
  const install = createEquipmentForm('install')
  install.equipmentChecks[0].photo = { fileName: 'hacked.jpg', mimeType: 'image/png', caption: 'Nameplate', takenAt: '2026-12-02T09:00' }
  const slot = itemPhotoSlot('item0001', 'install', 'eq-nameplate')

  const existing = createEquipmentForm('install')
  existing.equipmentChecks[0].photo = { fileName: `${slot}.jpg`, mimeType: 'image/jpeg', caption: '', takenAt: '' }
  const base = parseStoreChecklistInput({ info: { locationName: 'Toko A' }, equipment: [] }).value
  const saved = { ...base, equipment: [{ ...createEquipmentEntry('item0001'), install: existing }] }

  const result = parseStoreChecklistInput(
    { info: { locationName: 'Toko A' }, equipment: [{ id: 'item0001', equipmentName: 'AC', install }] },
    saved
  )
  assert.equal(result.ok, true)
  const photo = result.value.equipment[0].install.equipmentChecks[0].photo
  assert.equal(photo.fileName, `${slot}.jpg`)
  assert.equal(photo.mimeType, 'image/jpeg')
  assert.equal(photo.caption, 'Nameplate')
})

test('parseStoreChecklistInput drops photo files when there is no saved record', () => {
  const install = createEquipmentForm('install')
  install.equipmentChecks[0].photo = { fileName: 'x.jpg', mimeType: 'image/png', caption: '', takenAt: '' }
  const result = parseStoreChecklistInput({
    info: { locationName: 'Toko A' },
    equipment: [{ id: 'item0001', equipmentName: 'AC', install }],
  })
  assert.equal(result.value.equipment[0].install.equipmentChecks[0].photo.fileName, null)
})

test('equipmentTableRows reports Open until a form is selesai and gates removal', () => {
  const done = createEquipmentEntry('item0001')
  done.equipmentName = 'AC 1'
  done.install = finish(createEquipmentForm('install'))
  const open = createEquipmentEntry('item0002')
  open.equipmentName = 'Freezer 1'
  open.install = createEquipmentForm('install')
  const rows = equipmentTableRows([done, open])
  assert.equal(rows[0].install, 'selesai')
  assert.equal(rows[0].removal, 'belum')
  assert.equal(rows[0].canRemove, true)
  assert.equal(rows[1].install, 'open')
  assert.equal(rows[1].canRemove, false)
  assert.equal(equipmentTableRows([createEquipmentEntry('item0003')])[0].install, 'belum')
})

test('normalizeStoredRecord keeps v2 records and migrates old ones with their metadata', () => {
  const legacy = { ...createEmptyChecklist('2026-12-01'), id: 'rec-00000001', createdAt: 'c', updatedAt: 'u', createdBy: 'a', updatedBy: 'b' }
  legacy.info.locationName = 'Toko A'
  legacy.info.equipmentName = 'AC'
  const migrated = normalizeStoredRecord(legacy)
  assert.equal(migrated.version, 2)
  assert.equal(migrated.id, 'rec-00000001')
  assert.equal(migrated.updatedBy, 'b')
  assert.equal(migrated.equipment.length, 1)
  assert.equal(normalizeStoredRecord(migrated).equipment.length, 1)
  assert.equal(normalizeStoredRecord({ info: {} }), null)
})

test('withItemPhoto and getItemPhoto address one check photo', () => {
  const base = parseStoreChecklistInput({ info: { locationName: 'Toko A' }, equipment: [] }).value
  const entry = { ...createEquipmentEntry('item0001'), install: createEquipmentForm('install') }
  const payload = { ...base, equipment: [entry] }
  const slot = itemPhotoSlot('item0001', 'install', 'iot-model')
  const next = withItemPhoto(payload, slot, { fileName: `${slot}.jpg`, mimeType: 'image/jpeg' })
  assert.equal(getItemPhoto({ ...payload, equipment: next }, slot).fileName, `${slot}.jpg`)
  assert.equal(getItemPhoto(payload, slot).fileName, null)
  assert.equal(withItemPhoto(payload, itemPhotoSlot('item0001', 'removal', 'iot-model'), {}), null)
  assert.equal(withItemPhoto(payload, itemPhotoSlot('item9999', 'install', 'iot-model'), {}), null)
})

test('isChecklistVisible lets a GS user see a checklist through an equipment device', () => {
  const scope = { kind: 'devices', deviceIds: ['CT-AABB'] }
  const item = { info: { deviceId: '', storeCode: '' }, equipment: [{ iotDeviceId: 'CT-AABB' }] }
  assert.equal(isChecklistVisible(item, scope, new Set()), true)
  assert.equal(isChecklistVisible({ info: { deviceId: '', storeCode: '' }, equipment: [] }, scope, new Set()), false)
})

test('summarizeStoreChecklist counts forms, checks and findings across equipment', () => {
  const base = parseStoreChecklistInput({ info: { locationName: 'Toko A' }, equipment: [] }).value
  assert.equal(summarizeStoreChecklist(base).status, 'draft')

  const done = { ...createEquipmentEntry('item0001'), install: finish(createEquipmentForm('install')) }
  const open = { ...createEquipmentEntry('item0002'), install: createEquipmentForm('install') }
  const summary = summarizeStoreChecklist({ ...base, equipment: [done, open] })
  assert.equal(summary.equipmentCount, 2)
  assert.equal(summary.installDone, 1)
  assert.equal(summary.removalCount, 0)
  assert.equal(summary.totalChecks, 32)
  assert.equal(summary.answeredChecks, 16)
  assert.equal(summary.status, 'draft')

  const bad = finish(createEquipmentForm('install'))
  bad.iotChecks[0].status = 'not_ok'
  assert.equal(summarizeStoreChecklist({ ...base, equipment: [{ ...done, install: bad }] }).status, 'issues')
})

test('summarizeStoreChecklist is complete with every form done and counts photos without requiring any', () => {
  const base = parseStoreChecklistInput({ info: { locationName: 'Toko A' }, equipment: [] }).value
  const done = { ...createEquipmentEntry('item0001'), install: finish(createEquipmentForm('install')) }
  const summary = summarizeStoreChecklist({ ...base, equipment: [done] })
  assert.equal(summary.status, 'complete')
  assert.equal(summary.photoCount, 0)
  const withPhoto = { ...base, equipment: [done], attachments: [{ ...createAttachment('att0001', 'Nameplate'), fileName: 'att0001.jpg' }] }
  assert.equal(summarizeStoreChecklist(withPhoto).photoCount, 1)
})
test('buildStoreChecklistSheets lists each equipment with its forms and keeps the other sheets', async () => {
  const { DEFAULT_MASTER_LIST } = await import('../lib/checklist.ts')
  const { buildStoreChecklistSheets } = await import('../lib/checklist-equipment.ts')
  const base = parseStoreChecklistInput({ info: { locationName: 'Toko A' }, equipment: [] }).value
  const entry = { ...createEquipmentEntry('item0001'), equipmentName: 'AC Sales', install: finish(createEquipmentForm('install')) }
  const sheets = buildStoreChecklistSheets({ ...base, equipment: [entry] }, DEFAULT_MASTER_LIST)
  assert.deepEqual(sheets.map((s) => s.name), ['Form Checklist', 'Data Pengukuran', 'Lampiran Foto', 'Master List'])
  const flat = sheets[0].rows.map((r) => r.join('|'))
  assert.ok(flat.some((r) => r.includes('AC Sales') && r.includes('Selesai') && r.includes('Belum dibuat')))
  assert.ok(flat.some((r) => r.startsWith('FORM PEMASANGAN - Equipment 1: AC Sales')))
  assert.ok(flat.some((r) => r.startsWith('Persetujuan Auditor|Auditor A|2026-12-02')))
})

test('parseStoreChecklistInput keeps attachments, unique ids, and server-managed files only for the same id', () => {
  const base = parseStoreChecklistInput({ info: { locationName: 'Toko A' }, equipment: [] }).value
  const saved = { ...base, attachments: [{ ...createAttachment('att0001', 'Nameplate'), fileName: 'att0001.jpg', mimeType: 'image/jpeg' }] }
  const result = parseStoreChecklistInput(
    {
      info: { locationName: 'Toko A' },
      attachments: [
        { id: 'att0001', category: ' Nameplate ', caption: 'Terbaca', fileName: 'x.png', mimeType: 'image/png' },
        { id: 'att0001', category: 'Panel' },
        { id: '../bad', category: 'Kabel' },
        { id: 'att0002', category: 'Baru', fileName: 'att0002.jpg' },
      ],
    },
    saved
  )
  const list = result.value.attachments
  assert.equal(list.length, 4)
  assert.equal(new Set(list.map((a) => a.id)).size, 4)
  assert.equal(list[0].category, 'Nameplate')
  assert.equal(list[0].fileName, 'att0001.jpg')
  assert.equal(list[0].mimeType, 'image/jpeg')
  assert.equal(list[3].fileName, null)
})

test('parseStoreChecklistInput caps attachments', () => {
  const attachments = Array.from({ length: 140 }, (_, i) => ({ id: `att${String(i).padStart(4, '0')}`, category: 'X' }))
  const result = parseStoreChecklistInput({ info: { locationName: 'Toko A' }, attachments })
  assert.equal(result.value.attachments.length, 100)
})

test('normalizeStoredRecord turns the earlier fixed photo slots into attachments', () => {
  const stored = {
    version: 2,
    id: 'rec-00000002',
    info: { locationName: 'Toko A', locationType: 'Toko', storeCode: '', deviceId: '', measurementDate: '', startTime: '', officerName: '', purpose: '' },
    equipment: [],
    measurements: [],
    tolerances: {},
    photos: [
      { slotId: 'nameplate', fileName: 'nameplate.jpg', mimeType: 'image/jpeg', caption: 'Jelas', takenAt: '', attached: true },
      { slotId: 'panel-grounding', fileName: null, mimeType: null, caption: '', takenAt: '', attached: false },
    ],
  }
  const record = normalizeStoredRecord(stored)
  assert.equal(record.attachments.length, 1)
  assert.equal(record.attachments[0].id, 'nameplate')
  assert.equal(record.attachments[0].category, 'Nameplate equipment (terbaca jelas)')
  assert.equal('photos' in record, false)
})

test('legacy records keep their photo files as attachments', () => {
  const legacy = createEmptyChecklist('2026-12-01')
  legacy.info.locationName = 'Toko A'
  legacy.photos = legacy.photos.map((p) => (p.slotId === 'equip-before' ? { ...p, fileName: 'equip-before.png', mimeType: 'image/png', attached: true } : p))
  const next = migrateLegacyChecklist(legacy)
  assert.equal(next.attachments.length, 1)
  assert.equal(next.attachments[0].fileName, 'equip-before.png')
})
