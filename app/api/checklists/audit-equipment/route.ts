import { NextResponse, type NextRequest } from 'next/server'
import { getRequestScope } from '@/lib/auth/access'
import { requireApiAccess } from '@/lib/auth/api-guard'
import { getAllowedStoreCodes } from '@/lib/services/checklist-store'
import { getStoreAuditEquipment } from '@/lib/services/equipment-catalog-service'

export const dynamic = 'force-dynamic'

const STORE_CODE = /^[A-Za-z0-9_-]{1,32}$/

export async function GET(request: NextRequest) {
  const denied = await requireApiAccess()
  if (denied) return denied

  const code = request.nextUrl.searchParams.get('store') ?? ''
  if (!STORE_CODE.test(code)) {
    return NextResponse.json({ error: 'Kode toko tidak valid.' }, { status: 400 })
  }

  try {
    const scope = await getRequestScope()
    if (scope.kind === 'none') return NextResponse.json({ audit: null, items: [] })
    if (scope.kind !== 'all') {
      const allowed = await getAllowedStoreCodes(scope)
      if (!allowed.has(code.toUpperCase())) return NextResponse.json({ audit: null, items: [] })
    }
    return NextResponse.json(await getStoreAuditEquipment(code))
  } catch (error) {
    console.error('API GET /api/checklists/audit-equipment error:', error)
    return NextResponse.json({ error: 'Data audit SPARTA belum bisa dimuat.' }, { status: 502 })
  }
}
