'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { MoreHorizontal, Search } from 'lucide-react'
import type { ManagedDevice } from '@/lib/types'
import { defaultPhaseName } from '@/lib/phase-keys'
import {
  DEVICE_KINDS,
  countByKind,
  deviceStatus,
  filterDevices,
  summarizeDevices,
  type BulkAction,
  type KindFilter,
} from '@/lib/device-list'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { BulkCaptureDialog } from './bulk-capture-dialog'
import { CaptureDialog, type CaptureMode } from './capture-controls'

// Factory names say nothing about the device; the id already names it.
const FACTORY_NAME = /^(sparta ct|sparta plug|tasmota)$/i

const formatWib = (epoch: number) =>
  new Date(epoch).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'medium', timeStyle: 'short' })

function Summary({ devices }: { devices: ManagedDevice[] }) {
  const s = summarizeDevices(devices)
  const facts: [string, number][] = [
    ['Perangkat', s.total],
    ['Online', s.online],
    ['Merekam', s.recording],
  ]
  if (s.stalled > 0) facts.push(['Rekaman macet', s.stalled])
  if (s.unknownCapture > 0) facts.push(['Status rekaman tidak terbaca', s.unknownCapture])
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {facts.map(([label, value]) => (
        <div key={label} className="flex flex-col">
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd
            className={
              label === 'Rekaman macet'
                ? 'text-xl font-semibold text-destructive tabular-nums'
                : 'text-xl font-semibold tabular-nums'
            }
          >
            {value.toLocaleString('id-ID')}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function CaptureCell({ device }: { device: ManagedDevice }) {
  const { capture } = device
  if (!capture) return <span className="text-xs text-destructive">Status tidak terbaca</span>
  const status = deviceStatus(device)
  if (status.key === 'finalizing') return <Badge variant="outline">{status.label}</Badge>
  if (!capture.active) return <span className="text-muted-foreground">Tidak merekam</span>
  return (
    <div className="flex min-w-0 flex-col items-start gap-1">
      <Badge variant={status.key === 'stalled' ? 'destructive' : 'default'}>{status.label}</Badge>
      <span className="max-w-56 truncate text-xs" title={capture.sessionName ?? undefined}>
        {capture.sessionName ?? '-'}
      </span>
      <span className="text-xs text-muted-foreground tabular-nums">
        {capture.count.toLocaleString('id-ID')} record
        {capture.lastRecordAt ? `, terakhir ${formatWib(capture.lastRecordAt)}` : ''}
      </span>
    </div>
  )
}

function RowActions({ device, onCommand }: { device: ManagedDevice; onCommand: (mode: CaptureMode) => void }) {
  const { capture } = device
  const canStart = !!capture && !capture.active && !capture.finalizing && device.sensors.some((s) => s.enabled)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Aksi untuk ${device.id}`} />}>
        <MoreHorizontal />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        <DropdownMenuGroup>
          {capture?.active ? (
            <>
              <DropdownMenuItem onClick={() => onCommand('interval')}>Ubah Interval</DropdownMenuItem>
              <DropdownMenuItem variant="destructive" onClick={() => onCommand('stop')}>
                Hentikan Rekaman
              </DropdownMenuItem>
            </>
          ) : (
            <DropdownMenuItem disabled={!canStart} onClick={() => onCommand('start')}>
              Mulai Rekaman
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href={`/perangkat/${encodeURIComponent(device.id)}`} />}>
            Detail dan Pengaturan
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DeviceTable({ devices, canControl }: { devices: ManagedDevice[]; canControl: boolean }) {
  const [kind, setKind] = useState<KindFilter>('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Set<string>>(() => new Set())
  const [bulk, setBulk] = useState<BulkAction | null>(null)
  const [command, setCommand] = useState<{ id: string; mode: CaptureMode } | null>(null)

  const counts = useMemo(() => countByKind(devices), [devices])
  const visible = useMemo(() => filterDevices(devices, { kind, query }), [devices, kind, query])
  // Bulk actions only reach rows the user can see, so a filter never hides a selected device.
  const chosen = visible.filter((d) => selected.has(d.id))
  const allChosen = visible.length > 0 && chosen.length === visible.length
  const commandDevice = command ? devices.find((d) => d.id === command.id) : undefined
  const kinds = DEVICE_KINDS.filter((k) => counts[k] > 0)

  function toggle(id: string, on: boolean) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (on) next.add(id)
      else next.delete(id)
      return next
    })
  }

  function toggleAll(on: boolean) {
    setSelected((prev) => {
      const next = new Set(prev)
      for (const d of visible) {
        if (on) next.add(d.id)
        else next.delete(d.id)
      }
      return next
    })
  }

  return (
    <section aria-label="Daftar perangkat" className="flex flex-col gap-4">
      <Summary devices={devices} />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <ToggleGroup
          aria-label="Filter tipe perangkat"
          variant="outline"
          spacing={0}
          value={[kind]}
          onValueChange={(value) => value[0] && setKind(value[0] as KindFilter)}
          className="flex-wrap"
        >
          <ToggleGroupItem value="all">
            Semua <span className="text-muted-foreground tabular-nums">{counts.all}</span>
          </ToggleGroupItem>
          {kinds.map((k) => (
            <ToggleGroupItem key={k} value={k}>
              {k} <span className="text-muted-foreground tabular-nums">{counts[k]}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div className="relative w-full lg:w-72">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            aria-label="Cari perangkat"
            placeholder="Cari ID, nama, atau kode toko"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-9 pl-8"
          />
        </div>
      </div>

      {canControl && (
        <div className="flex min-h-9 flex-wrap items-center gap-2" aria-live="polite">
          {chosen.length === 0 ? (
            <p className="text-sm text-muted-foreground">Centang perangkat untuk memulai atau menghentikan rekaman sekaligus.</p>
          ) : (
            <>
              <p className="mr-2 text-sm font-medium">{chosen.length} perangkat dipilih</p>
              <Button size="sm" onClick={() => setBulk('start')}>
                Mulai Rekaman
              </Button>
              <Button size="sm" variant="destructive" onClick={() => setBulk('stop')}>
                Hentikan Rekaman
              </Button>
              <Button size="sm" variant="ghost" onClick={() => toggleAll(false)}>
                Batal pilih
              </Button>
            </>
          )}
        </div>
      )}

      <Table scrollLabel="Tabel perangkat, geser ke samping untuk kolom lain">
        <TableHeader>
          <TableRow>
            {canControl && (
              <TableHead className="w-10">
                <Checkbox
                  aria-label="Pilih semua perangkat yang tampil"
                  checked={allChosen}
                  indeterminate={chosen.length > 0 && !allChosen}
                  disabled={visible.length === 0}
                  onCheckedChange={(on) => toggleAll(on)}
                />
              </TableHead>
            )}
            <TableHead>Perangkat</TableHead>
            <TableHead>Tipe</TableHead>
            <TableHead>Toko dan fasa</TableHead>
            <TableHead>Koneksi</TableHead>
            <TableHead>Rekaman</TableHead>
            <TableHead>Jam perangkat</TableHead>
            <TableHead className="text-right">Sensor</TableHead>
            {canControl && <TableHead className="w-12"><span className="sr-only">Aksi</span></TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.length === 0 ? (
            <TableRow>
              <TableCell colSpan={canControl ? 9 : 7} className="py-10 text-center text-muted-foreground">
                Tidak ada perangkat yang cocok.{' '}
                <Button
                  variant="link"
                  className="h-auto p-0"
                  onClick={() => {
                    setKind('all')
                    setQuery('')
                  }}
                >
                  Tampilkan semua
                </Button>
              </TableCell>
            </TableRow>
          ) : (
            visible.map((d) => {
              const isChosen = selected.has(d.id)
              return (
                <TableRow key={d.id} data-state={isChosen ? 'selected' : undefined}
                  className="align-top data-[state=selected]:bg-muted"
                >
                  {canControl && (
                    <TableCell>
                      <Checkbox
                        aria-label={`Pilih ${d.id}`}
                        checked={isChosen}
                        onCheckedChange={(on) => toggle(d.id, on)}
                      />
                    </TableCell>
                  )}
                  <TableCell>
                    <Link
                      href={`/perangkat/${encodeURIComponent(d.id)}`}
                      className="font-medium underline-offset-4 hover:underline"
                    >
                      {d.id}
                    </Link>
                    {!FACTORY_NAME.test(d.name.trim()) && d.name !== d.id && (
                      <p className="max-w-56 truncate text-xs text-muted-foreground" title={d.name}>
                        {d.name}
                      </p>
                    )}
                  </TableCell>
                  <TableCell>{d.kind}</TableCell>
                  <TableCell>
                    {d.location ? (
                      `${d.location.storeCode} · ${defaultPhaseName(d.location.phase)}`
                    ) : (
                      <span className="text-muted-foreground">Belum dipasang</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={d.online ? 'default' : 'secondary'}>{d.online ? 'Online' : 'Offline'}</Badge>
                  </TableCell>
                  <TableCell>
                    <CaptureCell device={d} />
                  </TableCell>
                  <TableCell className="text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                    {d.lastSeen ?? '-'}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {d.sensors.filter((s) => s.enabled).length}/{d.sensors.length}
                  </TableCell>
                  {canControl && (
                    <TableCell className="text-right">
                      <RowActions device={d} onCommand={(mode) => setCommand({ id: d.id, mode })} />
                    </TableCell>
                  )}
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>

      {canControl && commandDevice && (
        <CaptureDialog device={commandDevice} mode={command?.mode ?? null} onClose={() => setCommand(null)} />
      )}
      {canControl && (
        <BulkCaptureDialog
          action={bulk}
          devices={chosen}
          onClose={() => setBulk(null)}
          onFinished={() => setSelected(new Set())}
        />
      )}
    </section>
  )
}
