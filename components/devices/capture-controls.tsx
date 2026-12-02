'use client'

import { useState } from 'react'
import type { ManagedDevice } from '@/lib/types'
import { MAX_INTERVAL_S, MAX_NAME_LENGTH, MIN_INTERVAL_S } from '@/lib/control-commands'
import { Check } from '@/components/form-controls'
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
import { Input } from '@/components/ui/input'
import { useCommand } from './use-command'

export type CaptureMode = 'start' | 'stop' | 'interval'

export function CommandError({ message }: { message: string | null }) {
  return message ? (
    <p role="alert" className="text-sm text-destructive">
      {message}
    </p>
  ) : null
}

export function IntervalField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-medium">Interval (detik)</span>
      <Input
        type="number"
        inputMode="numeric"
        min={MIN_INTERVAL_S}
        max={MAX_INTERVAL_S}
        step={1}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9"
      />
      <span className="text-xs text-muted-foreground">
        {MIN_INTERVAL_S} sampai {MAX_INTERVAL_S} detik.
      </span>
    </label>
  )
}

export function SessionNameField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-medium">Nama sesi</span>
      <Input
        required
        maxLength={MAX_NAME_LENGTH}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Nama sesi rekaman"
        className="h-9"
      />
    </label>
  )
}

// One command dialog for a device, opened from the device page buttons or from a table row menu.
// It stays open after a command that succeeded with a warning, so the warning is read.
export function CaptureDialog({
  device,
  mode,
  onClose,
}: {
  device: ManagedDevice
  mode: CaptureMode | null
  onClose: () => void
}) {
  return (
    <Dialog open={mode !== null} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        {mode && <CaptureForm key={mode} device={device} mode={mode} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  )
}

function CaptureForm({ device, mode, onClose }: { device: ManagedDevice; mode: CaptureMode; onClose: () => void }) {
  const { runDetailed, pending, error, warning } = useCommand()
  const enabled = device.sensors.filter((s) => s.enabled)
  const capture = device.capture
  const [name, setName] = useState('')
  const [interval, setIntervalValue] = useState(String(capture?.interval ?? MIN_INTERVAL_S))
  const [phases, setPhases] = useState<string[]>(() => enabled.map((s) => s.phase))
  const [sent, setSent] = useState(false)

  async function submit(body: object) {
    const result = await runDetailed('/api/control/capture', { ...body, deviceId: device.id })
    if (!result.ok) return
    if (result.warning) setSent(true)
    else onClose()
  }

  if (sent && warning) {
    return (
      <>
        <DialogHeader>
          <DialogTitle>Perintah terkirim ke {device.id}</DialogTitle>
          <DialogDescription>{warning}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button type="button" />}>Tutup</DialogClose>
        </DialogFooter>
      </>
    )
  }

  const cancel = <DialogClose render={<Button type="button" variant="outline" disabled={pending} />}>Batal</DialogClose>

  if (mode === 'stop') {
    return (
      <>
        <DialogHeader>
          <DialogTitle>Hentikan rekaman {device.id}?</DialogTitle>
          <DialogDescription>
            Sesi &quot;{capture?.sessionName ?? '-'}&quot; ditutup dan tidak bisa dilanjutkan. Datanya tetap tersimpan.
          </DialogDescription>
        </DialogHeader>
        <CommandError message={error} />
        <DialogFooter>
          {cancel}
          <Button variant="destructive" disabled={pending} onClick={() => submit({ action: 'stop' })}>
            {pending ? 'Menghentikan' : 'Hentikan Rekaman'}
          </Button>
        </DialogFooter>
      </>
    )
  }

  if (mode === 'interval') {
    return (
      <form
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault()
          submit({ action: 'interval', interval: Number(interval) })
        }}
      >
        <DialogHeader>
          <DialogTitle>Ubah interval {device.id}</DialogTitle>
          <DialogDescription>Berlaku untuk record berikutnya di sesi yang berjalan.</DialogDescription>
        </DialogHeader>
        <IntervalField value={interval} onChange={setIntervalValue} />
        <CommandError message={error} />
        <DialogFooter>
          {cancel}
          <Button type="submit" disabled={pending}>
            {pending ? 'Menyimpan' : 'Simpan Interval'}
          </Button>
        </DialogFooter>
      </form>
    )
  }

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault()
        submit({ action: 'start', sessionName: name, interval: Number(interval), phases })
      }}
    >
      <DialogHeader>
        <DialogTitle>Mulai rekaman {device.id}</DialogTitle>
        <DialogDescription>
          Counter energi meter lama, CT, dan Plug diulang dari 0 saat rekaman dimulai. Total kWh di portal tetap berlanjut.
        </DialogDescription>
      </DialogHeader>
      <SessionNameField value={name} onChange={setName} />
      <IntervalField value={interval} onChange={setIntervalValue} />
      <fieldset className="flex flex-col gap-1">
        <legend className="mb-1 font-medium">Sensor</legend>
        {enabled.map((s) => (
          <Check
            key={s.phase}
            label={s.name === s.phase ? s.name : `${s.name} (${s.phase})`}
            checked={phases.includes(s.phase)}
            onChange={(on) => setPhases((prev) => (on ? [...prev, s.phase] : prev.filter((p) => p !== s.phase)))}
          />
        ))}
      </fieldset>
      <CommandError message={error} />
      <DialogFooter>
        {cancel}
        <Button type="submit" disabled={pending || phases.length === 0}>
          {pending ? 'Memulai' : 'Mulai Rekaman'}
        </Button>
      </DialogFooter>
    </form>
  )
}

export function CaptureControls({ device }: { device: ManagedDevice }) {
  const [mode, setMode] = useState<CaptureMode | null>(null)
  const enabled = device.sensors.filter((s) => s.enabled)
  const { capture } = device

  if (!capture) {
    return (
      <p role="alert" className="text-sm text-muted-foreground">
        Server IoT tidak menjawab, jadi kontrol rekaman dimatikan. Muat ulang halaman.
      </p>
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      {capture.active ? (
        <>
          <Button variant="destructive" onClick={() => setMode('stop')}>
            Hentikan Rekaman
          </Button>
          <Button variant="outline" onClick={() => setMode('interval')}>
            Ubah Interval
          </Button>
        </>
      ) : (
        <Button onClick={() => setMode('start')} disabled={capture.finalizing || enabled.length === 0}>
          {capture.finalizing ? 'Menutup Rekaman' : 'Mulai Rekaman'}
        </Button>
      )}
      {enabled.length === 0 && (
        <p className="w-full text-sm text-muted-foreground">Aktifkan minimal satu sensor untuk mulai merekam.</p>
      )}
      <CaptureDialog device={device} mode={mode} onClose={() => setMode(null)} />
    </div>
  )
}
