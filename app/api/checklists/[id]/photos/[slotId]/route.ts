import { NextResponse, type NextRequest } from 'next/server'
import { getRequestScope } from '@/lib/auth/access'
import { requireApiAccess, requireChecklistWriteAccess } from '@/lib/auth/api-guard'
import { MAX_PHOTO_BYTES } from '@/lib/checklist'
import { DriveError } from '@/lib/photo-drive'
import {
  deleteChecklistPhoto,
  getVisibleChecklist,
  readChecklistPhoto,
  saveChecklistPhoto,
  StoreError,
} from '@/lib/services/checklist-store'

export const dynamic = 'force-dynamic'

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status })

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string; slotId: string }> }
) {
  const denied = await requireApiAccess()
  if (denied) return denied

  const { id, slotId } = await context.params
  try {
    const scope = await getRequestScope()
    const visible = await getVisibleChecklist(id, scope)
    if (!visible) return bad('Foto tidak ditemukan.', 404)

    const photo = await readChecklistPhoto(id, slotId)
    if (!photo) return bad('Foto tidak ditemukan.', 404)

    return new NextResponse(new Uint8Array(photo.bytes), {
      status: 200,
      headers: {
        'Content-Type': photo.mimeType,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'private, no-store',
      },
    })
  } catch (error) {
    if (error instanceof DriveError) return bad(error.message, 502)
    console.error('API GET photo error:', error)
    return bad('Foto gagal dimuat.', 500)
  }
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string; slotId: string }> }
) {
  const access = await requireChecklistWriteAccess()
  if ('denied' in access) return access.denied

  const { id, slotId } = await context.params
  try {
    const formData = await request.formData()
    const fileField = formData.get('file')
    if (!(fileField instanceof File)) return bad('File foto wajib dipilih.')
    if (fileField.size > MAX_PHOTO_BYTES) return bad('Ukuran foto maksimal 5 MB.')

    const bytes = new Uint8Array(await fileField.arrayBuffer())
    const caption = formData.get('caption')
    const takenAt = formData.get('takenAt')

    const result = await saveChecklistPhoto(
      id,
      slotId,
      bytes,
      {
        caption: typeof caption === 'string' ? caption : undefined,
        takenAt: typeof takenAt === 'string' ? takenAt : undefined,
      },
      access.viewer.userId
    )
    if (!result.ok) return bad(result.error, result.status)
    console.info('Checklist photo', JSON.stringify({ userId: access.viewer.userId, action: 'upload', id, slotId }))
    return NextResponse.json({ ok: true, photo: result.photo })
  } catch (error) {
    if (error instanceof StoreError) return bad(error.message, 409)
    console.error('API POST photo error:', error)
    return bad('Foto gagal diunggah.', 500)
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string; slotId: string }> }
) {
  const access = await requireChecklistWriteAccess()
  if ('denied' in access) return access.denied

  const { id, slotId } = await context.params
  try {
    const result = await deleteChecklistPhoto(id, slotId, access.viewer.userId)
    if (!result.ok) return bad(result.error, result.status)
    console.info('Checklist photo', JSON.stringify({ userId: access.viewer.userId, action: 'delete', id, slotId }))
    return NextResponse.json({ ok: true })
  } catch (error) {
    if (error instanceof StoreError) return bad(error.message, 409)
    console.error('API DELETE photo error:', error)
    return bad('Foto gagal dihapus.', 500)
  }
}
