'use client'

import { useMemo } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import {
  canStartRemoval,
  equipmentTableRows,
  type EquipmentEntry,
  type EquipmentForm,
  type FormKind,
  type RowFormState,
} from '@/lib/checklist-equipment'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'

export interface ActiveForm {
  entryId: string
  kind: FormKind
}

function isUntouched(form: EquipmentForm | null): boolean {
  if (!form) return true
  const checks = [...form.equipmentChecks, ...form.iotChecks, ...form.verificationChecks]
  return (
    checks.every((c) => c.status === '' && c.note === '') &&
    [...form.equipmentChecks, ...form.iotChecks].every((c) => !c.photo.fileName) &&
    form.findingsNote === '' &&
    form.approval.auditor.name === '' &&
    form.approval.storeTeam.name === ''
  )
}

function FormCell({
  state,
  kind,
  entry,
  readOnly,
  onOpen,
}: {
  state: RowFormState
  kind: FormKind
  entry: EquipmentEntry
  readOnly: boolean
  onOpen: () => void
}) {
  const label = `${kind === 'install' ? 'pemasangan' : 'pelepasan'} ${entry.equipmentName || entry.equipmentType}`
  if (state === 'belum') {
    if (kind === 'removal' && !canStartRemoval(entry)) {
      return <span className="text-xs text-muted-foreground">Menunggu pemasangan selesai</span>
    }
    if (readOnly) return <span className="text-muted-foreground">-</span>
    return (
      <Button type="button" variant="outline" size="sm" onClick={onOpen} aria-label={`Isi form ${label}`}>
        Isi form
      </Button>
    )
  }
  return (
    <div className="flex items-center gap-2">
      <Badge
        variant={state === 'selesai' ? 'outline' : 'secondary'}
        className={cn(state === 'selesai' && 'border-primary/40 text-primary')}
      >
        {state === 'selesai' ? 'Selesai' : 'Open'}
      </Badge>
      <Button type="button" variant="outline" size="sm" onClick={onOpen} aria-label={`Buka form ${label}`}>
        Buka
      </Button>
    </div>
  )
}

export function EquipmentTable({
  equipment,
  readOnly,
  onAdd,
  onEdit,
  onDelete,
  onOpenForm,
}: {
  equipment: EquipmentEntry[]
  readOnly: boolean
  onAdd: () => void
  onEdit: (entryId: string) => void
  onDelete: (entryId: string) => void
  onOpenForm: (entryId: string, kind: FormKind) => void
}) {
  const rows = useMemo(() => equipmentTableRows(equipment), [equipment])

  if (equipment.length === 0) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-lg border border-dashed p-6">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-foreground">Belum ada equipment di checklist ini.</p>
          <p className="max-w-prose text-sm text-muted-foreground">
            {readOnly
              ? 'Auditor akan menambahkan equipment yang diukur di toko ini.'
              : 'Tambahkan dari audit SPARTA toko ini agar jenis, nama, dan daya terisi otomatis, atau isi manual.'}
          </p>
        </div>
        {!readOnly && (
          <Button type="button" onClick={onAdd}>
            <Plus data-icon="inline-start" aria-hidden="true" />
            Tambah Equipment
          </Button>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <Table scrollLabel="Daftar equipment yang diukur">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-10">No</TableHead>
            <TableHead className="min-w-56">Equipment</TableHead>
            <TableHead className="min-w-36">ID Equipment</TableHead>
            <TableHead className="min-w-36">Alat IoT</TableHead>
            <TableHead className="min-w-44">Form Pemasangan</TableHead>
            <TableHead className="min-w-52">Form Pelepasan</TableHead>
            {!readOnly && <TableHead className="w-24 text-right">Aksi</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {equipment.map((entry, idx) => {
            const row = rows[idx]
            const name = entry.equipmentName || entry.equipmentType || `Equipment ${idx + 1}`
            const spec = [
              entry.equipmentType,
              entry.nameplatePowerW !== null ? `${entry.nameplatePowerW} W` : '',
              entry.nameplateCurrentA !== null ? `${entry.nameplateCurrentA} A` : '',
              entry.duration,
            ]
              .filter(Boolean)
              .join(' · ')
            const locked = !isUntouched(entry.install) || entry.removal !== null
            return (
              <TableRow key={entry.id}>
                <TableCell className="tabular-nums text-muted-foreground">{idx + 1}</TableCell>
                <TableCell className="whitespace-normal">
                  <span className="block font-medium text-foreground">{name}</span>
                  {spec && <span className="block text-xs text-muted-foreground">{spec}</span>}
                </TableCell>
                <TableCell className="tabular-nums">{entry.equipmentId || '-'}</TableCell>
                <TableCell>{entry.iotDeviceId || '-'}</TableCell>
                <TableCell>
                  <FormCell
                    state={row.install}
                    kind="install"
                    entry={entry}
                    readOnly={readOnly}
                    onOpen={() => onOpenForm(entry.id, 'install')}
                  />
                </TableCell>
                <TableCell>
                  <FormCell
                    state={row.removal}
                    kind="removal"
                    entry={entry}
                    readOnly={readOnly}
                    onOpen={() => onOpenForm(entry.id, 'removal')}
                  />
                </TableCell>
                {!readOnly && (
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Ubah ${name}`}
                        onClick={() => onEdit(entry.id)}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Hapus ${name}`}
                        disabled={locked}
                        title={locked ? 'Form sudah terisi, equipment tidak bisa dihapus' : undefined}
                        onClick={() => onDelete(entry.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                  </TableCell>
                )}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>

      {!readOnly && (
        <div>
          <Button type="button" variant="outline" onClick={onAdd} disabled={equipment.length >= 50}>
            <Plus data-icon="inline-start" aria-hidden="true" />
            Tambah Equipment
          </Button>
        </div>
      )}
    </div>
  )
}
