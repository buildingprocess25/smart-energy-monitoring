import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getRequestAccess } from '@/lib/auth/access'
import { canEditChecklists } from '@/lib/auth/access-rules'
import {
  getChecklistLookupOptions,
  getVisibleChecklist,
  isStoreConfigured,
  readMasterList,
} from '@/lib/services/checklist-store'
import { ChecklistEditor } from '@/components/checklist/checklist-editor'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Detail Checklist Pengukuran | Smart Energy Monitoring',
}

export default async function ChecklistDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const access = await getRequestAccess()
  const scope = access.status === 'ok' ? access.scope : { kind: 'none' as const }
  const canEdit = access.status === 'ok' && canEditChecklists(access.viewer?.role ?? null)

  const [record, master, lookup] = await Promise.all([
    getVisibleChecklist(id, scope),
    readMasterList(),
    getChecklistLookupOptions(),
  ])

  if (!record) notFound()

  const { id: recordId, createdAt, updatedAt, createdBy, updatedBy, ...payload } = record
  void createdAt
  void updatedAt
  void createdBy
  void updatedBy

  return (
    <ChecklistEditor
      initialId={recordId}
      initialData={payload}
      master={master}
      lookup={lookup}
      canEdit={canEdit}
      storeReady={isStoreConfigured()}
    />
  )
}
