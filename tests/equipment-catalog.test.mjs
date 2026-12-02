import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  auditItemName,
  defaultNameFor,
  estimatedWatts,
  findAuditItemByName,
  suggestAuditItems,
  entriesFromAuditItem,
  mapAuditRows,
  typeChoiceGroups,
} from '../lib/equipment-catalog.ts'

const row = (over = {}) => ({
  audit_id: 'a1',
  validation_status: 'VALIDATED',
  audit_date: '2026-11-20T03:00:00.000Z',
  item_id: 'i1',
  type_name: 'Air Conditioner',
  device_category: 'VAC',
  brand_name: 'Gree',
  custom_label: null,
  qty: 2,
  nameplate_kw: null,
  area_target: 'SALES',
  ...over,
})

test('auditItemName joins label and brand without repeating the brand', () => {
  assert.equal(auditItemName('Shop Sign TL LED', 'Inlite', ''), 'Shop Sign TL LED Inlite')
  assert.equal(auditItemName('Paket Kasir', '', ''), 'Paket Kasir')
  assert.equal(auditItemName('', 'panasonic', 'Exhaust Fan Panasonic'), 'Exhaust Fan Panasonic')
  assert.equal(auditItemName('Chiller', 'Sanden', 'Chiller Display 2 Pintu'), 'Chiller Display 2 Pintu Sanden')
})

test('mapAuditRows maps rows, falls back for custom equipment and reports the audit', () => {
  assert.deepEqual(mapAuditRows([]), { audit: null, items: [] })
  const result = mapAuditRows([row(), row({ item_id: 'i2', type_name: null, device_category: null, qty: '5', brand_name: 'panasonic', custom_label: 'exhaust fan', nameplate_kw: '0.04' })])
  assert.deepEqual(result.audit, { status: 'VALIDATED', date: '2026-11-20' })
  assert.equal(result.items[0].typeName, 'Air Conditioner')
  assert.equal(result.items[0].name, 'Air Conditioner Gree')
  assert.equal(result.items[1].typeName, 'Lainnya')
  assert.equal(result.items[1].deviceCategory, 'Lainnya')
  assert.equal(result.items[1].qty, 5)
  assert.equal(result.items[1].nameplateKw, 0.04)
})

test('mapAuditRows never returns a quantity below one', () => {
  assert.equal(mapAuditRows([row({ qty: 0 })]).items[0].qty, 1)
  assert.equal(mapAuditRows([row({ qty: null })]).items[0].qty, 1)
})

test('entriesFromAuditItem makes one numbered row per unit, capped, with nameplate watts', () => {
  const [item] = mapAuditRows([row({ qty: 3, nameplate_kw: 1.071 })]).items
  const entries = entriesFromAuditItem(item)
  assert.equal(entries.length, 3)
  assert.equal(entries[0].equipmentName, 'Air Conditioner Gree 1')
  assert.equal(entries[2].equipmentName, 'Air Conditioner Gree 3')
  assert.equal(entries[0].equipmentType, 'Air Conditioner')
  assert.equal(entries[0].nameplatePowerW, 1071)

  const single = entriesFromAuditItem(mapAuditRows([row({ qty: 1 })]).items[0])
  assert.equal(single[0].equipmentName, 'Air Conditioner Gree')
  assert.equal(single[0].nameplatePowerW, null)

  assert.equal(entriesFromAuditItem(mapAuditRows([row({ qty: 40 })]).items[0]).length, 10)
})

test('typeChoiceGroups groups the SPARTA master and appends unknown local or current types', () => {
  const groups = typeChoiceGroups(
    [
      { name: 'Standing Freezer', deviceCategory: 'Refrigeration' },
      { name: 'Air Conditioner', deviceCategory: 'VAC' },
      { name: 'Chiller Display 1 Pintu', deviceCategory: 'Refrigeration' },
      { name: 'air conditioner', deviceCategory: 'VAC' },
    ],
    ['AC', 'Standing Freezer', 'Pompa'],
    'Display Cooler (Chiller)'
  )
  assert.deepEqual(groups.map((g) => g.label), ['Refrigeration', 'VAC', 'Daftar lokal'])
  assert.deepEqual(groups[0].types, ['Chiller Display 1 Pintu', 'Standing Freezer'])
  assert.deepEqual(groups[1].types, ['Air Conditioner'])
  assert.deepEqual(groups[2].types, ['AC', 'Pompa', 'Display Cooler (Chiller)'])
})

test('typeChoiceGroups has no local group when everything is in the master', () => {
  const groups = typeChoiceGroups([{ name: 'LED TV', deviceCategory: 'Signage & Display' }], ['led tv'], 'LED TV')
  assert.deepEqual(groups.map((g) => g.label), ['Signage & Display'])
})

const items = mapAuditRows([
  row({ item_id: 'a', type_name: 'Air Conditioner', brand_name: 'Gree' }),
  row({ item_id: 'b', type_name: 'Standing Freezer', brand_name: 'Sanden', nameplate_kw: 0.6 }),
  row({ item_id: 'c', type_name: 'Standing Freezer', brand_name: 'Aqua', qty: 1 }),
]).items

test('suggestAuditItems narrows to the chosen type and defaultNameFor proposes a name', () => {
  assert.equal(suggestAuditItems(items, '').length, 3)
  assert.deepEqual(suggestAuditItems(items, 'standing freezer').map((i) => i.id), ['b', 'c'])
  assert.equal(defaultNameFor('Standing Freezer', items), 'Standing Freezer Sanden')
  assert.equal(defaultNameFor('Mesin Kopi', items), 'Mesin Kopi')
  assert.equal(defaultNameFor('', items), '')
})

test('findAuditItemByName matches ignoring case and spaces', () => {
  assert.equal(findAuditItemByName(items, ' air conditioner gree ')?.id, 'a')
  assert.equal(findAuditItemByName(items, 'Unknown'), null)
  assert.equal(findAuditItemByName(items, ''), null)
})

test('estimatedWatts reads the master default only when it is positive', () => {
  const catalog = [
    { name: 'Air Conditioner', deviceCategory: 'VAC', defaultKw: 1.071 },
    { name: 'Bel Toko', deviceCategory: 'Other', defaultKw: 0 },
    { name: 'LED TV', deviceCategory: 'Signage' },
  ]
  assert.equal(estimatedWatts(catalog, 'air conditioner'), 1071)
  assert.equal(estimatedWatts(catalog, 'Bel Toko'), null)
  assert.equal(estimatedWatts(catalog, 'LED TV'), null)
  assert.equal(estimatedWatts(catalog, 'Nope'), null)
})
