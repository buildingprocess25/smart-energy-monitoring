import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { getRequestAccess } from '@/lib/auth/access'
import { canEditChecklists } from '@/lib/auth/access-rules'
import { createEmptyChecklist } from '@/lib/checklist'
import { jakartaToday } from '@/lib/jakarta-range'
import {
  getChecklistLookupOptions,
  isStoreConfigured,
  readMasterList,
} from '@/lib/services/checklist-store'
import { ChecklistEditor } from '@/components/checklist/checklist-editor'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Buat Checklist Pengukuran | Smart Energy Monitoring',
}

export default async function NewChecklistPage() {
  const access = await getRequestAccess()
  const viewer = access.status === 'ok' ? access.viewer : null
  if (!canEditChecklists(viewer?.role ?? null)) redirect('/checklist')

  const [master, lookup] = await Promise.all([readMasterList(), getChecklistLookupOptions()])
  const initial = createEmptyChecklist(jakartaToday(), master.tolerances)
  if (viewer?.name) {
    initial.info.officerName = viewer.name
    initial.signOff.officerName = viewer.name
  }

  return (
    <ChecklistEditor
      initialId={null}
      initialData={initial}
      master={master}
      lookup={lookup}
      canEdit
      storeReady={isStoreConfigured()}
    />
  )
}
