'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { ManagedDevice } from '@/lib/types'
import { MIN_INTERVAL_S } from '@/lib/control-commands'
import { bulkEligibility, runBulk, type BulkAction, type BulkOutcome } from '@/lib/device-list'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { IntervalField, SessionNameField } from './capture-controls'

const OUTCOME: Record<BulkOutcome['status'], { label: string; variant: 'secondary' | 'destructive' | 'outline' }> = {
  ok: { label: 'Berhasil', variant: 'secondary' },
  failed: { label: 'Gagal', variant: 'destructive' },
  unknown: { label: 'Hasil tidak diketahui', variant: 'outline' },
}

async function postCapture(body: object) {
  const res = await fetch('/api/control/capture', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = (await res.json().catch(() => null)) as { error?: string; warning?: string } | null
  return { status: res.status, error: data?.error, warning: data?.warning }
}

function DeviceList({ children }: { children: React.ReactNode }) {
  return <ul className="flex max-h-60 flex-col divide-y overflow-y-auto rounded-lg border text-sm">{children}</ul>
}

// Sends one command per device, one after another, through the same route as a single command.
export function BulkCaptureDialog({
  action,
  devices,
  onClose,
  onFinished,
}: {
  action: BulkAction | null
  devices: ManagedDevice[]
  onClose: () => void
  onFinished: () => void
}) {
  const [running, setRunning] = useState(false)
  return (
    <Dialog open={action !== null} onOpenChange={(next) => !next && !running && onClose()}>
      <DialogContent className="sm:max-w-lg">
        {action && (
          <BulkForm
            key={action}
            action={action}
            devices={devices}
            onRunning={setRunning}
            onFinished={onFinished}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

function BulkForm({
  action,
  devices,
  onRunning,
  onFinished,
}: {
  action: BulkAction
  devices: ManagedDevice[]
  onRunning: (running: boolean) => void
  onFinished: () => void
}) {
  const router = useRouter()
  // Frozen when the dialog opens: a page refresh mid-run must not change who receives the command.
  const [{ eligible, skipped }] = useState(() => bulkEligibility(devices, action))
  const [name, setName] = useState('')
  const [interval, setIntervalValue] = useState(String(MIN_INTERVAL_S))
  const [outcomes, setOutcomes] = useState<BulkOutcome[] | null>(null)
  const [done, setDone] = useState(false)
  const start = action === 'start'
  const verb = start ? 'Mulai rekaman' : 'Hentikan rekaman'

  async function submit() {
    onRunning(true)
    setOutcomes([])
    const byId = new Map(eligible.map((d) => [d.id, d]))
    await runBulk(
      eligible.map((d) => d.id),
      (deviceId) => {
        if (!start) return postCapture({ action: 'stop', deviceId })
        const phases = (byId.get(deviceId)?.sensors ?? []).filter((s) => s.enabled).map((s) => s.phase)
        return postCapture({ action: 'start', deviceId, sessionName: name, interval: Number(interval), phases })
      },
      (outcome) => setOutcomes((prev) => [...(prev ?? []), outcome])
    )
    setDone(true)
    onRunning(false)
    onFinished()
    router.refresh()
  }

  if (outcomes) {
    const failed = outcomes.filter((o) => o.status !== 'ok').length
    return (
      <div className="flex flex-col gap-5">
        <DialogHeader>
          <DialogTitle>
            {done ? `${verb} selesai` : `${verb}: ${outcomes.length} dari ${eligible.length}`}
          </DialogTitle>
          <DialogDescription aria-live="polite">
            {!done
              ? 'Perintah dikirim satu per satu. Jangan tutup halaman ini.'
              : failed === 0
                ? `Semua ${outcomes.length} perangkat berhasil.`
                : `${outcomes.length - failed} berhasil, ${failed} perlu dicek. Hasil yang tidak diketahui jangan langsung diulang: cek statusnya di tabel dulu.`}
          </DialogDescription>
        </DialogHeader>
        <DeviceList>
          {outcomes.map((o) => (
            <li key={o.id} className="flex flex-col gap-1 px-3 py-2">
              <span className="flex items-center justify-between gap-3">
                <span className="font-medium">{o.id}</span>
                <Badge variant={OUTCOME[o.status].variant}>{OUTCOME[o.status].label}</Badge>
              </span>
              {o.message && <span className="text-xs text-muted-foreground">{o.message}</span>}
            </li>
          ))}
        </DeviceList>
        <DialogFooter>
          <DialogClose render={<Button type="button" disabled={!done} />}>Tutup</DialogClose>
        </DialogFooter>
      </div>
    )
  }

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault()
        if (eligible.length > 0) submit()
      }}
    >
      <DialogHeader>
        <DialogTitle>
          {verb} {eligible.length} perangkat
        </DialogTitle>
        <DialogDescription>
          {start
            ? 'Tiap perangkat mendapat sesi sendiri dengan nama ini dan merekam semua sensor aktifnya. Counter energi CT dan Plug diulang dari 0; total kWh di portal tetap berlanjut.'
            : 'Sesi yang berjalan di perangkat ini ditutup dan tidak bisa dilanjutkan. Datanya tetap tersimpan.'}
        </DialogDescription>
      </DialogHeader>

      {eligible.length > 0 && (
        <DeviceList>
          {eligible.map((d) => (
            <li key={d.id} className="flex items-center justify-between gap-3 px-3 py-2">
              <span className="font-medium">{d.id}</span>
              <span className="truncate text-xs text-muted-foreground">
                {start
                  ? `${d.sensors.filter((s) => s.enabled).length} sensor`
                  : (d.capture?.sessionName ?? '-')}
              </span>
            </li>
          ))}
        </DeviceList>
      )}

      {skipped.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">Dilewati ({skipped.length})</p>
          <DeviceList>
            {skipped.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 px-3 py-2">
                <span className="font-medium">{s.id}</span>
                <span className="text-xs text-muted-foreground">{s.reason}</span>
              </li>
            ))}
          </DeviceList>
        </div>
      )}

      {start && eligible.length > 0 && (
        <>
          <SessionNameField value={name} onChange={setName} />
          <IntervalField value={interval} onChange={setIntervalValue} />
        </>
      )}

      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose>
        <Button type="submit" variant={start ? 'default' : 'destructive'} disabled={eligible.length === 0}>
          {eligible.length === 0 ? 'Tidak ada yang bisa diproses' : `${verb} (${eligible.length})`}
        </Button>
      </DialogFooter>
    </form>
  )
}
