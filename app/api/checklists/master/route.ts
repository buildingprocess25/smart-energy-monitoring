import { NextResponse, type NextRequest } from 'next/server'
import { requireApiAccess, requireChecklistWriteAccess } from '@/lib/auth/api-guard'
import { parseMasterList } from '@/lib/checklist'
import { readJsonBody } from '@/lib/json-body'
import { readMasterList, saveMasterList, StoreError } from '@/lib/services/checklist-store'

export const dynamic = 'force-dynamic'

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status })

export async function GET() {
  const denied = await requireApiAccess()
  if (denied) return denied
  try {
    const master = await readMasterList()
    return NextResponse.json({ master })
  } catch (error) {
    console.error('API GET /api/checklists/master error:', error)
    return bad('Master List gagal dimuat.', 500)
  }
}

export async function PUT(request: NextRequest) {
  const access = await requireChecklistWriteAccess()
  if ('denied' in access) return access.denied

  const body = await readJsonBody(request)
  const parsed = parseMasterList(body)
  if (!parsed.ok) return bad(parsed.error)

  try {
    const master = await saveMasterList(parsed.value)
    console.info('Checklist master', JSON.stringify({ userId: access.viewer.userId, action: 'update' }))
    return NextResponse.json({ ok: true, master })
  } catch (error) {
    if (error instanceof StoreError) return bad(error.message, 409)
    console.error('API PUT /api/checklists/master error:', error)
    return bad('Master List gagal disimpan.', 500)
  }
}
