import { NextResponse, type NextRequest } from 'next/server'
import { getRequestScope } from '@/lib/auth/access'
import { requireApiAccess, requireChecklistWriteAccess } from '@/lib/auth/api-guard'
import { readJsonBody } from '@/lib/json-body'
import { readVisibleChecklists, saveChecklist, StoreError } from '@/lib/services/checklist-store'

export const dynamic = 'force-dynamic'

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status })

export async function GET() {
  const denied = await requireApiAccess()
  if (denied) return denied
  try {
    const scope = await getRequestScope()
    const checklists = await readVisibleChecklists(scope)
    return NextResponse.json({ checklists })
  } catch (error) {
    console.error('API GET /api/checklists error:', error)
    return bad('Daftar checklist gagal dimuat.', 500)
  }
}

export async function POST(request: NextRequest) {
  const access = await requireChecklistWriteAccess()
  if ('denied' in access) return access.denied

  const body = await readJsonBody(request)
  if (!body) return bad('Data checklist tidak valid atau terlalu besar.')

  try {
    const result = await saveChecklist(null, body, access.viewer.userId)
    if (!result.ok) return bad(result.error, result.status)
    console.info('Checklist', JSON.stringify({ userId: access.viewer.userId, action: 'create', id: result.record.id }))
    return NextResponse.json({ ok: true, checklist: result.record }, { status: 201 })
  } catch (error) {
    if (error instanceof StoreError) return bad(error.message, 409)
    console.error('API POST /api/checklists error:', error)
    return bad('Checklist gagal disimpan.', 500)
  }
}
