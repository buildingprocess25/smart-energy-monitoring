import { Suspense } from 'react'
import type { Metadata } from 'next'
import { getRequestAccess } from '@/lib/auth/access'
import { canControlDevices } from '@/lib/auth/access-rules'
import { getManagedDevices } from '@/lib/services/device-service'
import { DeviceHealthSection } from '@/components/devices/device-health'
import { DeviceTable } from '@/components/devices/device-table'
import { DeviceTree } from '@/components/devices/device-tree'
import { Skeleton } from '@/components/ui/skeleton'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Perangkat | Smart Energy Monitoring' }

export default async function DevicesPage() {
  const [access, devices] = await Promise.all([getRequestAccess(), getManagedDevices()])
  const canControl = access.status === 'ok' && canControlDevices(access.viewer?.role ?? null)

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Perangkat</h1>
        <p className="text-sm text-muted-foreground">
          {canControl
            ? 'Pilih perangkat untuk memulai atau menghentikan rekaman, satu per satu atau sekaligus.'
            : 'Status perangkat yang boleh Anda lihat.'}
        </p>
      </div>
      {devices.length === 0 ? (
        <p className="rounded-2xl border border-dashed px-4 py-12 text-center text-sm text-muted-foreground">
          Belum ada perangkat yang boleh Anda lihat.
        </p>
      ) : (
        <DeviceTable devices={devices} canControl={canControl} />
      )}
      {devices.length > 0 && (
        <Suspense fallback={<Skeleton className="h-40 w-full rounded-2xl" />}>
          <DeviceTree />
        </Suspense>
      )}
      <Suspense fallback={<Skeleton className="h-64 w-full rounded-2xl" />}>
        <DeviceHealthSection />
      </Suspense>
    </div>
  )
}
