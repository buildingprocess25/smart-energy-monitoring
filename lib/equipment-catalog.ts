// Pure rules that turn SPARTA energy data (equipment master and audit items) into checklist equipment.
// No Next.js or database imports so `node --test` can load it directly.

export interface CatalogType {
  name: string
  deviceCategory: string
  defaultKw?: number | null
}

export interface AuditRow {
  audit_id: string
  validation_status: string
  audit_date: string | Date
  item_id: string
  type_name: string | null
  device_category: string | null
  brand_name: string | null
  custom_label: string | null
  qty: number | string | null
  nameplate_kw: number | string | null
  area_target: string | null
}

export interface AuditEquipment {
  id: string
  typeName: string
  deviceCategory: string
  name: string
  qty: number
  nameplateKw: number | null
  area: string
}

export interface AuditEquipmentResult {
  audit: { status: string; date: string } | null
  items: AuditEquipment[]
}

export interface TypeChoiceGroup {
  label: string
  types: string[]
}

export const MAX_UNITS_PER_AUDIT_ITEM = 10
const LOCAL_GROUP = 'Daftar lokal'

function toNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null
  const n = Number(value)
  return Number.isFinite(n) ? n : null
}

function isoDay(value: string | Date): string {
  const d = value instanceof Date ? value : new Date(value)
  return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10)
}

export function auditItemName(typeName: string, brand: string, label: string): string {
  const base = (label || typeName).trim()
  const maker = brand.trim()
  if (!maker || base.toLowerCase().includes(maker.toLowerCase())) return base
  return `${base} ${maker}`.trim()
}

export function mapAuditRows(rows: readonly AuditRow[]): AuditEquipmentResult {
  if (rows.length === 0) return { audit: null, items: [] }
  const first = rows[0]
  const items = rows.map((r): AuditEquipment => {
    const typeName = (r.type_name ?? '').trim() || 'Lainnya'
    const qty = toNumber(r.qty)
    return {
      id: r.item_id,
      typeName,
      deviceCategory: (r.device_category ?? '').trim() || 'Lainnya',
      name: auditItemName(typeName, r.brand_name ?? '', r.custom_label ?? ''),
      qty: qty !== null && qty >= 1 ? Math.floor(qty) : 1,
      nameplateKw: toNumber(r.nameplate_kw),
      area: (r.area_target ?? '').trim(),
    }
  })
  return { audit: { status: first.validation_status, date: isoDay(first.audit_date) }, items }
}

// One checklist row per physical unit, so each unit can carry its own equipment ID.
export function entriesFromAuditItem(item: AuditEquipment): { equipmentType: string; equipmentName: string; nameplatePowerW: number | null }[] {
  const units = Math.min(item.qty, MAX_UNITS_PER_AUDIT_ITEM)
  const watts = nameplateWatts(item)
  return Array.from({ length: units }, (_, i) => ({
    equipmentType: item.typeName,
    equipmentName: units > 1 ? `${item.name} ${i + 1}` : item.name,
    nameplatePowerW: watts,
  }))
}

// SPARTA master first, grouped by device category; local list entries that SPARTA lacks follow.
export function typeChoiceGroups(
  catalog: readonly CatalogType[],
  localTypes: readonly string[],
  current: string
): TypeChoiceGroup[] {
  const known = new Set<string>()
  const groups = new Map<string, string[]>()
  for (const t of catalog) {
    const name = t.name.trim()
    if (!name || known.has(name.toLowerCase())) continue
    known.add(name.toLowerCase())
    const group = t.deviceCategory.trim() || 'Lainnya'
    groups.set(group, [...(groups.get(group) ?? []), name])
  }
  const extra: string[] = []
  for (const name of [...localTypes, current]) {
    const clean = name.trim()
    if (!clean || known.has(clean.toLowerCase())) continue
    known.add(clean.toLowerCase())
    extra.push(clean)
  }
  const out = [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([label, types]) => ({ label, types: [...types].sort((a, b) => a.localeCompare(b)) }))
  if (extra.length > 0) out.push({ label: LOCAL_GROUP, types: extra })
  return out
}

function sameText(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase()
}

// Audit items of the chosen type first; with no type chosen, every item of the store.
export function suggestAuditItems(items: readonly AuditEquipment[], type: string): AuditEquipment[] {
  if (!type.trim()) return [...items]
  return items.filter((i) => sameText(i.typeName, type))
}

export function findAuditItemByName(items: readonly AuditEquipment[], name: string): AuditEquipment | null {
  const clean = name.trim()
  if (!clean) return null
  return items.find((i) => sameText(i.name, clean)) ?? null
}

// The equipment name to propose after a type is chosen: the store's own item, else the type name.
export function defaultNameFor(type: string, items: readonly AuditEquipment[]): string {
  const clean = type.trim()
  if (!clean) return ''
  return suggestAuditItems(items, clean)[0]?.name ?? clean
}

export function nameplateWatts(item: Pick<AuditEquipment, 'nameplateKw'>): number | null {
  return item.nameplateKw === null ? null : Math.round(item.nameplateKw * 1000 * 10) / 10
}

// SPARTA's estimate for a type. It is a formula default, not a nameplate, so it is only shown as a hint.
export function estimatedWatts(catalog: readonly CatalogType[], type: string): number | null {
  const found = catalog.find((t) => sameText(t.name, type))
  const kw = found?.defaultKw
  return kw === null || kw === undefined || !(kw > 0) ? null : Math.round(kw * 1000)
}
