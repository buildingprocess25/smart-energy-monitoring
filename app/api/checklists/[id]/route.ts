import { NextResponse, type NextRequest } from 'next/server'
import { getRequestScope } from '@/lib/auth/access'
import { requireApiAccess, requireChecklistWriteAccess } from '@/lib/auth/api-guard'
import { readJsonBody } from '@/lib/json-body'
import {
  deleteChecklist,
  getVisibleChecklist,
  saveChecklist,
  StoreError,
} from '@/lib/services/checklist-store'

export const dynamic = 'force-dynamic'

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status })

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const denied = await requireApiAccess()
  if (denied) return denied

  const { id } = await context.params
  try {
    const scope = await getRequestScope()
    const checklist = await getVisibleChecklist(id, scope)
    if (!checklist) return bad('Checklist tidak ditemukan.', 404)
    return NextResponse.json({ checklist })
  } catch (error) {
    console.error('API GET /api/checklists/[id] error:', error)
    return bad('Checklist gagal dimuat.', 500)
  }
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const access = await requireChecklistWriteAccess()
  if ('denied' in access) return access.denied

  const { id } = await context.params
  const body = await readJsonBody(request)
  if (!body) return bad('Data checklist tidak valid atau terlalu besar.')

  try {
    const result = await saveChecklist(id, body, access.viewer.userId)
    if (!result.ok) return bad(result.error, result.status)
    console.info('Checklist', JSON.stringify({ userId: access.viewer.userId, action: 'update', id }))
    return NextResponse.json({ ok: true, checklist: result.record })
  } catch (error) {
    if (error instanceof StoreError) return bad(error.message, 409)
    console.error('API PATCH /api/checklists/[id] error:', error)
    return bad('Checklist gagal diperbarui.', 500)
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const access = await requireChecklistWriteAccess()
  if ('denied' in access) return access.denied

  const { id } = await context.params
  try {
    const removed = await deleteChecklist(id)
    if (!removed) return bad('Checklist tidak ditemukan.', 404)
    console.info('Checklist', JSON.stringify({ userId: access.viewer.userId, action: 'delete', id }))
    return NextResponse.json({ ok: true })
  } catch (error) {
    if (error instanceof StoreError) return bad(error.message, 409)
    console.error('API DELETE /api/checklists/[id] error:', error)
    return bad('Checklist gagal dihapus.', 500)
  }
}
