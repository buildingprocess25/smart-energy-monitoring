import type { Metadata } from 'next'
import { getRequestAccess } from '@/lib/auth/access'
import { canEditChecklists } from '@/lib/auth/access-rules'
import { ChecklistList } from '@/components/checklist/checklist-list'
import {
  isStoreConfigured,
  readMasterList,
  readVisibleChecklists,
} from '@/lib/services/checklist-store'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Checklist Pengukuran | Smart Energy Monitoring',
  description: 'Form checklist pemasangan, verifikasi clamp meter, dan dokumentasi foto pengukuran energi IoT.',
}

export default async function ChecklistPage() {
  const access = await getRequestAccess()
  const scope = access.status === 'ok' ? access.scope : { kind: 'none' as const }
  const canEdit = access.status === 'ok' && canEditChecklists(access.viewer?.role ?? null)
  const storeReady = isStoreConfigured()

  const [checklists, master] = await Promise.all([
    readVisibleChecklists(scope).catch((error) => {
      console.error('Checklist: gagal membaca daftar', error)
      return []
    }),
    readMasterList().catch((error) => {
      console.error('Checklist: gagal membaca master list', error)
      return undefined
    }),
  ])

  const { DEFAULT_MASTER_LIST } = await import('@/lib/checklist')

  return (
    <ChecklistList
      initialChecklists={checklists}
      master={master ?? DEFAULT_MASTER_LIST}
      canEdit={canEdit}
      storeReady={storeReady}
    />
  )
}
