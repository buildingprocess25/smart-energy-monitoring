'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { AlertTriangle, Camera, CheckCircle2, ClipboardList, Plus, Search } from 'lucide-react'
import {
  summarizeChecklist,
  type ChecklistRecord,
  type ChecklistSummary,
  type MasterListSettings,
} from '@/lib/checklist'
import { MasterListDialog } from '@/components/checklist/master-list-dialog'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  STICKY_HEADER_CLASS,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'

type StatusFilter = 'all' | 'complete' | 'draft' | 'issues'

const PRESSED = 'aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground'

function formatDateId(iso: string) {
  if (!iso) return '-'
  const d = new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: iso.length === 10 ? 'UTC' : 'Asia/Jakarta',
  })
}

function StatusPill({ summary }: { summary: ChecklistSummary }) {
  if (summary.status === 'issues') {
    const count = summary.notOkChecks + summary.abnormalMeasurements
    return (
      <Badge variant="outline" className="gap-1 border-destructive/40 text-destructive">
        <AlertTriangle className="size-3" aria-hidden="true" />
        Ada temuan ({count})
      </Badge>
    )
  }
  if (summary.status === 'complete') {
    return (
      <Badge variant="outline" className="gap-1 border-primary/40 text-primary">
        <CheckCircle2 className="size-3" aria-hidden="true" />
        Lengkap
      </Badge>
    )
  }
  return (
    <Badge variant="secondary" className="gap-1">
      <ClipboardList className="size-3" aria-hidden="true" />
      Draf
    </Badge>
  )
}

export function ChecklistList({
  initialChecklists,
  master,
  canEdit,
  storeReady,
}: {
  initialChecklists: ChecklistRecord[]
  master: MasterListSettings
  canEdit: boolean
  storeReady: boolean
}) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

  const enriched = useMemo(
    () => initialChecklists.map((item) => ({ item, summary: summarizeChecklist(item) })),
    [initialChecklists]
  )

  const counts = useMemo(() => {
    let complete = 0
    let issues = 0
    let draft = 0
    for (const { summary } of enriched) {
      if (summary.status === 'complete') complete++
      else if (summary.status === 'issues') issues++
      else draft++
    }
    return { all: enriched.length, complete, issues, draft }
  }, [enriched])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return enriched.filter(({ item, summary }) => {
      if (statusFilter !== 'all' && summary.status !== statusFilter) return false
      if (!needle) return true
      return [
        item.info.locationName,
        item.info.storeCode,
        item.info.equipmentName,
        item.info.equipmentType,
        item.info.equipmentId,
        item.info.officerName,
        item.info.deviceId,
      ].some((v) => v?.toLowerCase().includes(needle))
    })
  }, [enriched, query, statusFilter])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Checklist Pengukuran IoT
          </h1>
          <p className="text-sm text-muted-foreground">
            Dokumentasi pemasangan, verifikasi alat ukur pembanding, dan lampiran foto pengukuran energi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <MasterListDialog initial={master} canEdit={canEdit} />
          {canEdit && (
            <Link
              href="/checklist/baru"
              className={cn(buttonVariants(), !storeReady && 'pointer-events-none opacity-50')}
              aria-disabled={!storeReady}
            >
              <Plus data-icon="inline-start" aria-hidden="true" />
              Buat Checklist
            </Link>
          )}
        </div>
      </div>

      {!storeReady && (
        <div role="alert" className="rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-foreground">
          Penyimpanan belum disiapkan di server. Isi variabel <code className="font-mono text-xs">REPORT_DATA_DIR</code> di Dokploy agar checklist dan foto bisa disimpan.
        </div>
      )}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari lokasi, equipment, perangkat, atau petugas"
            aria-label="Cari checklist pengukuran"
            className="h-10 pl-9 sm:h-9"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ToggleGroup
            aria-label="Filter status checklist"
            variant="outline"
            spacing={0}
            value={[statusFilter]}
            onValueChange={(next) => next[0] && setStatusFilter(next[0] as StatusFilter)}
          >
            <ToggleGroupItem value="all" className={cn('min-h-10 sm:min-h-8', PRESSED)}>
              Semua ({counts.all})
            </ToggleGroupItem>
            <ToggleGroupItem value="issues" className={cn('min-h-10 sm:min-h-8', PRESSED)}>
              Temuan ({counts.issues})
            </ToggleGroupItem>
            <ToggleGroupItem value="draft" className={cn('min-h-10 sm:min-h-8', PRESSED)}>
              Draf ({counts.draft})
            </ToggleGroupItem>
            <ToggleGroupItem value="complete" className={cn('min-h-10 sm:min-h-8', PRESSED)}>
              Lengkap ({counts.complete})
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed px-6 py-14 text-center">
          <p className="text-sm font-medium text-foreground">
            {initialChecklists.length === 0
              ? 'Belum ada checklist pengukuran yang tersimpan.'
              : 'Tidak ada checklist yang cocok dengan pencarian atau filter ini.'}
          </p>
          <p className="max-w-md text-xs text-muted-foreground">
            {initialChecklists.length === 0
              ? canEdit
                ? 'Mulai dengan tombol Buat Checklist untuk mencatat pemasangan perangkat IoT, perbandingan clamp meter, dan foto lapangan.'
                : 'Checklist akan muncul di sini setelah auditor mencatat pengukuran untuk perangkat di toko Anda.'
              : 'Coba ubah kata kunci atau pilih filter Semua untuk melihat seluruh checklist.'}
          </p>
          {initialChecklists.length === 0 && canEdit && storeReady && (
            <Link href="/checklist/baru" className={buttonVariants({ size: 'sm' })}>
              <Plus data-icon="inline-start" aria-hidden="true" />
              Buat Checklist Pertama
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="hidden md:block">
            <Table scrollLabel="Daftar checklist pengukuran IoT">
              <TableHeader className={STICKY_HEADER_CLASS}>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Lokasi &amp; Equipment</TableHead>
                  <TableHead>Tanggal &amp; Petugas</TableHead>
                  <TableHead>Cek A-D</TableHead>
                  <TableHead>Data Ukur</TableHead>
                  <TableHead>Foto Wajib</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visible.map(({ item, summary }) => (
                  <TableRow key={item.id}>
                    <TableCell className="max-w-72 py-3">
                      <Link
                        href={`/checklist/${encodeURIComponent(item.id)}`}
                        className="block truncate font-semibold text-foreground hover:text-primary hover:underline"
                      >
                        {item.info.locationName}
                      </Link>
                      <span className="block truncate text-xs text-muted-foreground">
                        {[item.info.equipmentName || item.info.equipmentType, item.info.deviceId]
                          .filter(Boolean)
                          .join(' · ') || item.info.locationType}
                      </span>
                    </TableCell>
                    <TableCell className="py-3">
                      <span suppressHydrationWarning className="block tabular-nums text-foreground">
                        {formatDateId(item.info.measurementDate)}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {item.info.officerName || '-'}
                      </span>
                    </TableCell>
                    <TableCell className="py-3 tabular-nums">
                      <span className="font-medium text-foreground">
                        {summary.answeredChecks}/{summary.totalChecks}
                      </span>
                      {summary.notOkChecks > 0 && (
                        <span className="block text-xs text-destructive">{summary.notOkChecks} Not OK</span>
                      )}
                    </TableCell>
                    <TableCell className="py-3 tabular-nums">
                      <span>{summary.measurementCount} baris</span>
                      {summary.abnormalMeasurements > 0 && (
                        <span className="block text-xs text-destructive">
                          {summary.abnormalMeasurements} di luar batas
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="py-3 tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Camera className="size-3.5 text-muted-foreground" aria-hidden="true" />
                        {summary.requiredPhotosAttached}/{summary.requiredPhotosTotal}
                      </span>
                    </TableCell>
                    <TableCell className="py-3">
                      <StatusPill summary={summary} />
                    </TableCell>
                    <TableCell className="py-3 text-right">
                      <Link
                        href={`/checklist/${encodeURIComponent(item.id)}`}
                        className={buttonVariants({ variant: 'outline', size: 'sm' })}
                      >
                        Buka
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-col gap-3 md:hidden">
            {visible.map(({ item, summary }) => (
              <Card key={item.id}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">{item.info.locationName}</CardTitle>
                    <StatusPill summary={summary} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {[item.info.equipmentName || item.info.equipmentType, item.info.deviceId]
                      .filter(Boolean)
                      .join(' · ') || item.info.locationType}
                  </p>
                </CardHeader>
                <CardContent>
                  <dl className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <dt className="text-muted-foreground">Cek A-D</dt>
                      <dd className="font-semibold tabular-nums text-foreground">
                        {summary.answeredChecks}/{summary.totalChecks}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Data Ukur</dt>
                      <dd className="font-semibold tabular-nums text-foreground">
                        {summary.measurementCount} baris
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Foto Wajib</dt>
                      <dd className="font-semibold tabular-nums text-foreground">
                        {summary.requiredPhotosAttached}/{summary.requiredPhotosTotal}
                      </dd>
                    </div>
                  </dl>
                </CardContent>
                <CardFooter className="flex items-center justify-between gap-2">
                  <span suppressHydrationWarning className="text-xs text-muted-foreground">
                    {formatDateId(item.info.measurementDate)} · {item.info.officerName || '-'}
                  </span>
                  <Link
                    href={`/checklist/${encodeURIComponent(item.id)}`}
                    className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'min-h-10')}
                  >
                    Buka
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
