import 'server-only'
import { getSpartaPool } from '@/lib/db/pools'
import {
  mapAuditRows,
  type AuditEquipmentResult,
  type AuditRow,
  type CatalogType,
} from '@/lib/equipment-catalog'
import { createStaleCache } from '@/lib/stale-cache'

declare global {
  var _equipmentTypeCache: ReturnType<typeof createStaleCache<CatalogType[]>> | undefined
  var _auditEquipmentCache: ReturnType<typeof createStaleCache<AuditEquipmentResult>> | undefined
}

const typeCache = (globalThis._equipmentTypeCache ??= createStaleCache<CatalogType[]>({
  ttlMs: 10 * 60_000,
  retryAfterMs: 15_000,
  onError: (error) => console.error('Equipment catalog: gagal memuat jenis', error),
}))

const auditCache = (globalThis._auditEquipmentCache ??= createStaleCache<AuditEquipmentResult>({
  ttlMs: 60_000,
  maxKeys: 200,
  retryAfterMs: 15_000,
  onError: (error) => console.error('Equipment catalog: gagal memuat audit', error),
}))

// SPARTA equipment master (DB 1, SELECT only), the same list the store audit form uses.
export function getEquipmentTypes(): Promise<CatalogType[]> {
  return typeCache('types', async () => {
    const res = await getSpartaPool().query<{ name: string; device_category: string; default_kw: number | null }>(
      `SELECT name, device_category, default_kw::float8 AS default_kw
       FROM equipment_types
       WHERE archived_at IS NULL
       ORDER BY device_category, name`
    )
    return res.rows.map((r) => ({ name: r.name, deviceCategory: r.device_category, defaultKw: r.default_kw }))
  })
}

// Equipment of the store's current SPARTA audit: a validated audit wins over a newer unvalidated one.
export function getStoreAuditEquipment(storeCode: string): Promise<AuditEquipmentResult> {
  const code = storeCode.trim().toUpperCase()
  return auditCache(code, async () => {
    const res = await getSpartaPool().query<AuditRow>(
      `SELECT a.id::text AS audit_id,
              a.validation_status::text AS validation_status,
              a.audit_date,
              i.id::text AS item_id,
              t.name AS type_name,
              t.device_category,
              i.brand_name,
              i.custom_label,
              i.qty,
              i.nameplate_kw::float8 AS nameplate_kw,
              i.area_target::text AS area_target
       FROM audits a
       JOIN audit_items i ON i.audit_id = a.id
       LEFT JOIN equipment_types t ON t.id = i.equipment_type_id
       WHERE a.id = (
         SELECT a2.id
         FROM audits a2
         JOIN stores s ON s.id = a2.store_id
         WHERE UPPER(s.code) = $1 AND a2.superseded_at IS NULL
         ORDER BY (a2.validation_status::text = 'VALIDATED') DESC, a2.audit_date DESC
         LIMIT 1
       )
       ORDER BY i.area_target::text, COALESCE(t.name, i.custom_name), i.id`,
      [code]
    )
    return mapAuditRows(res.rows)
  })
}
