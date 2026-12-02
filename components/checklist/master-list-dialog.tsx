'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Settings2, X } from 'lucide-react'
import type { MasterListSettings } from '@/lib/checklist'
import { Field } from '@/components/form-controls'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const PRESSED = 'aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground'

function ListEditor({
  label,
  items,
  placeholder,
  emptyText,
  disabled,
  onChange,
}: {
  label: string
  items: string[]
  placeholder: string
  emptyText: string
  disabled: boolean
  onChange: (next: string[]) => void
}) {
  const [draft, setDraft] = useState('')

  function addItem() {
    const clean = draft.trim()
    if (!clean) return
    if (!items.some((v) => v.toLowerCase() === clean.toLowerCase())) onChange([...items, clean])
    setDraft('')
  }

  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-sm font-medium text-foreground">{label}</h3>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No</TableHead>
              <TableHead>Nama</TableHead>
              {!disabled && <TableHead className="w-12 text-right">Hapus</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={disabled ? 2 : 3} className="text-muted-foreground">
                  {emptyText}
                </TableCell>
              </TableRow>
            ) : (
              items.map((item, idx) => (
                <TableRow key={item}>
                  <TableCell className="tabular-nums text-muted-foreground">{idx + 1}</TableCell>
                  <TableCell className="whitespace-normal">{item}</TableCell>
                  {!disabled && (
                    <TableCell className="text-right">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Hapus ${item}`}
                        onClick={() => onChange(items.filter((x) => x !== item))}
                      >
                        <X aria-hidden="true" />
                      </Button>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      {!disabled && (
        <div className="flex gap-2">
          <Input
            aria-label={placeholder}
            value={draft}
            placeholder={placeholder}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addItem()
              }
            }}
          />
          <Button type="button" variant="outline" onClick={addItem} className="shrink-0">
            <Plus data-icon="inline-start" aria-hidden="true" />
            Tambah
          </Button>
        </div>
      )}
    </section>
  )
}

export function MasterListDialog({
  initial,
  canEdit,
  onSaved,
}: {
  initial: MasterListSettings
  canEdit: boolean
  onSaved?: (next: MasterListSettings) => void
}) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<MasterListSettings>(initial)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleOpenChange(next: boolean) {
    if (next) {
      setDraft(initial)
      setError(null)
    }
    if (!pending) setOpen(next)
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setPending(true)
    setError(null)
    try {
      const res = await fetch('/api/checklists/master', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      })
      const data = (await res.json().catch(() => null)) as { master?: MasterListSettings; error?: string } | null
      if (!res.ok || !data?.master) throw new Error(data?.error ?? 'Master List gagal disimpan.')
      onSaved?.(data.master)
      router.refresh()
      setOpen(false)
    } catch (err) {
      setError(err instanceof TypeError ? 'Server tidak bisa dihubungi. Coba lagi.' : (err as Error).message)
    } finally {
      setPending(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button type="button" variant="outline" />}>
        <Settings2 data-icon="inline-start" aria-hidden="true" />
        Master List
      </DialogTrigger>
      <DialogContent className="max-h-[85dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Master List dan Parameter Toleransi</DialogTitle>
          <DialogDescription>
            Daftar pilihan dropdown dan batas toleransi bawaan untuk checklist baru.
          </DialogDescription>
        </DialogHeader>

        <form id="master-list-form" onSubmit={save} className="flex flex-col gap-5">
          <ListEditor
            label="Jenis Equipment"
            items={draft.equipmentTypes}
            placeholder="Tambah jenis equipment"
            emptyText="Belum ada jenis equipment."
            disabled={!canEdit || pending}
            onChange={(equipmentTypes) => setDraft({ ...draft, equipmentTypes })}
          />
          <ListEditor
            label="Tipe Lokasi"
            items={draft.locationTypes}
            placeholder="Tambah tipe lokasi"
            emptyText="Belum ada tipe lokasi."
            disabled={!canEdit || pending}
            onChange={(locationTypes) => setDraft({ ...draft, locationTypes })}
          />
          <ListEditor
            label="Daftar Petugas"
            items={draft.officers}
            placeholder="Tambah nama petugas"
            emptyText="Belum ada petugas tersimpan."
            disabled={!canEdit || pending}
            onChange={(officers) => setDraft({ ...draft, officers })}
          />

          <ListEditor
            label="Kategori Foto"
            items={draft.photoCategories}
            placeholder="Tambah kategori foto"
            emptyText="Belum ada template kategori foto."
            disabled={!canEdit || pending}
            onChange={(photoCategories) => setDraft({ ...draft, photoCategories })}
          />

          <Separator />

          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Parameter Toleransi Bawaan</h3>
              <p className="text-xs text-muted-foreground">
                Dipakai otomatis saat mengecek tegangan, frekuensi, dan selisih clamp meter.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-foreground">Tegangan nominal sistem</span>
              <ToggleGroup
                variant="outline"
                spacing={0}
                value={[String(draft.tolerances.nominalVoltageV)]}
                onValueChange={(next) => {
                  const chosen = Number(next[0])
                  if (chosen === 220 || chosen === 380) {
                    setDraft({
                      ...draft,
                      tolerances: { ...draft.tolerances, nominalVoltageV: chosen },
                    })
                  }
                }}
              >
                <ToggleGroupItem value="220" disabled={!canEdit || pending} className={PRESSED}>
                  220 V (1 Fasa)
                </ToggleGroupItem>
                <ToggleGroupItem value="380" disabled={!canEdit || pending} className={PRESSED}>
                  380 V (3 Fasa)
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Toleransi tegangan (± %)">
                <Input
                  type="number"
                  step="0.1"
                  min={0}
                  max={50}
                  disabled={!canEdit || pending}
                  value={draft.tolerances.voltageTolerancePct}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      tolerances: { ...draft.tolerances, voltageTolerancePct: Number(e.target.value) || 0 },
                    })
                  }
                />
              </Field>
              <Field label="Frekuensi nominal (Hz)">
                <Input
                  type="number"
                  step="0.1"
                  min={1}
                  max={100}
                  disabled={!canEdit || pending}
                  value={draft.tolerances.nominalFrequencyHz}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      tolerances: { ...draft.tolerances, nominalFrequencyHz: Number(e.target.value) || 50 },
                    })
                  }
                />
              </Field>
              <Field label="Toleransi frekuensi (± Hz)">
                <Input
                  type="number"
                  step="0.1"
                  min={0}
                  max={10}
                  disabled={!canEdit || pending}
                  value={draft.tolerances.frequencyToleranceHz}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      tolerances: { ...draft.tolerances, frequencyToleranceHz: Number(e.target.value) || 0 },
                    })
                  }
                />
              </Field>
              <Field label="Toleransi selisih clamp meter (± %)">
                <Input
                  type="number"
                  step="0.1"
                  min={0}
                  max={50}
                  disabled={!canEdit || pending}
                  value={draft.tolerances.clampDiffTolerancePct}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      tolerances: { ...draft.tolerances, clampDiffTolerancePct: Number(e.target.value) || 0 },
                    })
                  }
                />
              </Field>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </form>

        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" disabled={pending} />}>
            Tutup
          </DialogClose>
          {canEdit && (
            <Button type="submit" form="master-list-form" disabled={pending}>
              {pending ? 'Menyimpan' : 'Simpan Master List'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
