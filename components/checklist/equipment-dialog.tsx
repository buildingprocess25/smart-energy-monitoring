'use client'

import { useEffect, useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import {
  defaultNameFor,
  entriesFromAuditItem,
  estimatedWatts,
  findAuditItemByName,
  nameplateWatts,
  suggestAuditItems,
  typeChoiceGroups,
  type AuditEquipment,
  type AuditEquipmentResult,
  type CatalogType,
} from '@/lib/equipment-catalog'
import type { EquipmentEntry } from '@/lib/checklist-equipment'
import { Check, Field } from '@/components/form-controls'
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
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export type EquipmentDraft = Pick<
  EquipmentEntry,
  'equipmentType' | 'equipmentName' | 'equipmentId' | 'nameplatePowerW' | 'nameplateCurrentA' | 'iotDeviceId' | 'duration'
>

const EMPTY = '__empty__'

function parseNum(raw: string): number | null {
  if (!raw.trim()) return null
  const n = Number(raw.replace(',', '.'))
  return Number.isFinite(n) ? n : null
}

function formatDay(iso: string): string {
  if (!iso) return '-'
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

type AuditState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: AuditEquipmentResult }

function useStoreAudit(storeCode: string, enabled: boolean): AuditState {
  const [state, setState] = useState<AuditState>(() => (enabled && storeCode ? { status: 'loading' } : { status: 'idle' }))

  useEffect(() => {
    if (!enabled || !storeCode) return
    const controller = new AbortController()
    fetch(`/api/checklists/audit-equipment?store=${encodeURIComponent(storeCode)}`, { signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => null)) as (AuditEquipmentResult & { error?: string }) | null
        if (!res.ok || !data) throw new Error(data?.error ?? 'Data audit SPARTA belum bisa dimuat.')
        setState({ status: 'ready', data })
      })
      .catch((err: unknown) => {
        if ((err as Error).name === 'AbortError') return
        setState({ status: 'error', message: err instanceof TypeError ? 'Server tidak bisa dihubungi.' : (err as Error).message })
      })
    return () => controller.abort()
  }, [storeCode, enabled])

  return state
}

function AuditPicker({
  storeCode,
  state,
  picked,
  onToggle,
}: {
  storeCode: string
  state: AuditState
  picked: ReadonlySet<string>
  onToggle: (id: string, next: boolean) => void
}) {
  if (!storeCode) {
    return (
      <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
        Pilih toko di Informasi Toko dulu agar daftar equipment dari audit SPARTA bisa dimuat. Atau isi manual di tab sebelah.
      </p>
    )
  }
  if (state.status === 'idle' || state.status === 'loading') {
    return <p className="p-4 text-sm text-muted-foreground">Memuat equipment dari audit SPARTA</p>
  }
  if (state.status === 'error') {
    return (
      <p role="alert" className="rounded-lg border border-destructive/40 p-4 text-sm text-destructive">
        {state.message} Coba buka dialog ini lagi, atau isi manual.
      </p>
    )
  }
  const { audit, items } = state.data
  if (!audit || items.length === 0) {
    return (
      <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
        Toko {storeCode} belum punya audit equipment di SPARTA. Isi manual di tab sebelah.
      </p>
    )
  }
  return (
    <div className="flex flex-col gap-3">
      <p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>Audit SPARTA {formatDay(audit.date)}</span>
        <Badge variant={audit.status === 'VALIDATED' ? 'outline' : 'secondary'}>
          {audit.status === 'VALIDATED' ? 'Tervalidasi' : 'Belum divalidasi'}
        </Badge>
      </p>
      <ul className="flex max-h-72 flex-col divide-y overflow-y-auto rounded-lg border">
        {items.map((item: AuditEquipment) => (
          <li key={item.id} className="px-3">
            <Check
              checked={picked.has(item.id)}
              onChange={(next) => onToggle(item.id, next)}
              label={
                <span className="flex min-w-0 flex-col py-1">
                  <span className="font-medium text-foreground">{item.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {item.typeName}
                    {item.qty > 1 ? ` · ${item.qty} unit` : ''}
                    {item.nameplateKw !== null ? ` · ${Math.round(item.nameplateKw * 1000)} W` : ''}
                  </span>
                </span>
              }
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function EquipmentDialog({
  mode,
  initial,
  storeCode,
  defaultDeviceId,
  catalog,
  localTypes,
  devices,
  onClose,
  onSave,
  onAddMany,
}: {
  mode: 'add' | 'edit'
  initial: EquipmentDraft
  storeCode: string
  defaultDeviceId: string
  catalog: CatalogType[]
  localTypes: string[]
  devices: { id: string; name: string }[]
  onClose: () => void
  onSave: (draft: EquipmentDraft) => void
  onAddMany: (drafts: EquipmentDraft[]) => void
}) {
  const [tab, setTab] = useState<'audit' | 'manual'>(mode === 'add' && storeCode ? 'audit' : 'manual')
  const [draft, setDraft] = useState<EquipmentDraft>(initial)
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set())
  const audit = useStoreAudit(storeCode, true)
  const [nameTouched, setNameTouched] = useState(mode === 'edit')
  const [powerTouched, setPowerTouched] = useState(mode === 'edit')
  const auditItems = useMemo(() => (audit.status === 'ready' ? audit.data.items : []), [audit])
  const suggestions = useMemo(() => suggestAuditItems(auditItems, draft.equipmentType), [auditItems, draft.equipmentType])
  const estimate = estimatedWatts(catalog, draft.equipmentType)

  const groups = useMemo(() => typeChoiceGroups(catalog, localTypes, draft.equipmentType), [catalog, localTypes, draft.equipmentType])
  const typeItems = useMemo(
    () => [{ value: EMPTY, label: 'Pilih jenis equipment' }, ...groups.flatMap((g) => g.types.map((t) => ({ value: t, label: t })))],
    [groups]
  )
  const deviceItems = useMemo(
    () => [{ value: EMPTY, label: 'Belum ditautkan' }, ...devices.map((d) => ({ value: d.id, label: `${d.id} (${d.name})` }))],
    [devices]
  )

  const pickedItems = audit.status === 'ready' ? audit.data.items.filter((i) => picked.has(i.id)) : []
  const pickedRows = pickedItems.reduce((sum, i) => sum + entriesFromAuditItem(i).length, 0)

  function patch(next: Partial<EquipmentDraft>) {
    setDraft((prev) => ({ ...prev, ...next }))
  }

  function chooseType(type: string) {
    const next: Partial<EquipmentDraft> = { equipmentType: type }
    if (!nameTouched) next.equipmentName = defaultNameFor(type, auditItems)
    if (!powerTouched) {
      const item = suggestAuditItems(auditItems, type)[0]
      next.nameplatePowerW = item && !nameTouched ? nameplateWatts(item) : null
    }
    patch(next)
  }

  function changeName(name: string) {
    setNameTouched(true)
    const item = findAuditItemByName(auditItems, name)
    if (!item) {
      patch({ equipmentName: name })
      return
    }
    patch({
      equipmentName: name,
      equipmentType: item.typeName,
      ...(powerTouched ? {} : { nameplatePowerW: nameplateWatts(item) }),
    })
  }

  function addPicked() {
    onAddMany(
      pickedItems.flatMap((item) =>
        entriesFromAuditItem(item).map((e) => ({
          equipmentType: e.equipmentType,
          equipmentName: e.equipmentName,
          equipmentId: '',
          nameplatePowerW: e.nameplatePowerW,
          nameplateCurrentA: null,
          iotDeviceId: defaultDeviceId,
          duration: '7 x 24 Jam',
        }))
      )
    )
  }

  const manualForm = (
    <form
      id="equipment-form"
      onSubmit={(e) => {
        e.preventDefault()
        onSave(draft)
      }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      <div className="flex min-w-0 flex-col gap-2">
        <span className="text-sm leading-none font-medium">Jenis equipment</span>
        <Select
          items={typeItems}
          value={draft.equipmentType || EMPTY}
          onValueChange={(v) => v !== null && chooseType(v === EMPTY ? '' : v)}
        >
          <SelectTrigger aria-label="Jenis equipment" className="w-full min-w-0">
            <SelectValue className="truncate" />
          </SelectTrigger>
          <SelectContent>
            {groups.map((group) => (
              <SelectGroup key={group.label}>
                <SelectLabel>{group.label}</SelectLabel>
                {group.types.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Field label="Nama equipment">
        <Input
          required
          list="equipment-name-suggestions"
          placeholder="Contoh: Chest Freezer CF 460"
          value={draft.equipmentName}
          onChange={(e) => changeName(e.target.value)}
        />
        <datalist id="equipment-name-suggestions">
          {suggestions.map((item) => (
            <option key={item.id} value={item.name} />
          ))}
        </datalist>
        {suggestions.length > 0 && (
          <span className="text-xs text-muted-foreground">
            Pilih dari audit SPARTA toko ini atau ketik nama sendiri.
          </span>
        )}
      </Field>

      <Field label="ID equipment">
        <Input
          placeholder="Contoh: SKG13/2603/132"
          value={draft.equipmentId}
          onChange={(e) => patch({ equipmentId: e.target.value })}
        />
      </Field>

      <div className="flex min-w-0 flex-col gap-2">
        <span className="text-sm leading-none font-medium">Alat IoT</span>
        <Select
          items={deviceItems}
          value={draft.iotDeviceId || EMPTY}
          onValueChange={(v) => v !== null && patch({ iotDeviceId: v === EMPTY ? '' : v })}
        >
          <SelectTrigger aria-label="Alat IoT" className="w-full min-w-0">
            <SelectValue className="truncate" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {deviceItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <Field label="Daya nameplate (W)">
        <Input
          type="number"
          step="0.1"
          min={0}
          placeholder="Contoh: 165"
          value={draft.nameplatePowerW ?? ''}
          onChange={(e) => {
            setPowerTouched(true)
            patch({ nameplatePowerW: parseNum(e.target.value) })
          }}
        />
        {estimate !== null && draft.nameplatePowerW === null && (
          <span className="text-xs text-muted-foreground">
            Estimasi SPARTA untuk jenis ini sekitar {estimate} W. Isi dari nameplate bila ada.
          </span>
        )}
      </Field>

      <Field label="Arus nameplate (A)">
        <Input
          type="number"
          step="0.01"
          min={0}
          placeholder="Contoh: 1.5"
          value={draft.nameplateCurrentA ?? ''}
          onChange={(e) => patch({ nameplateCurrentA: parseNum(e.target.value) })}
        />
      </Field>

      <div className="sm:col-span-2">
        <Field label="Lama pengukuran">
          <Input
            placeholder="Contoh: 7 x 24 Jam"
            value={draft.duration}
            onChange={(e) => patch({ duration: e.target.value })}
          />
        </Field>
      </div>
    </form>
  )

  return (
    <Dialog open onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{mode === 'add' ? 'Tambah Equipment' : 'Ubah Equipment'}</DialogTitle>
          <DialogDescription>
            {mode === 'add'
              ? 'Ambil dari audit SPARTA toko ini agar jenis, nama, dan daya terisi otomatis, atau isi manual.'
              : 'Jenis equipment mengikuti master SPARTA. ID equipment diisi manual.'}
          </DialogDescription>
        </DialogHeader>

        {mode === 'add' ? (
          <Tabs value={tab} onValueChange={(v) => setTab(v as 'audit' | 'manual')} className="gap-4">
            <TabsList>
              <TabsTrigger value="audit">Dari audit SPARTA</TabsTrigger>
              <TabsTrigger value="manual">Isi manual</TabsTrigger>
            </TabsList>
            <TabsContent value="audit">
              <AuditPicker
                storeCode={storeCode}
                state={audit}
                picked={picked}
                onToggle={(id, next) =>
                  setPicked((prev) => {
                    const copy = new Set(prev)
                    if (next) copy.add(id)
                    else copy.delete(id)
                    return copy
                  })
                }
              />
            </TabsContent>
            <TabsContent value="manual">{manualForm}</TabsContent>
          </Tabs>
        ) : (
          manualForm
        )}

        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose>
          {mode === 'add' && tab === 'audit' ? (
            <Button type="button" disabled={pickedRows === 0} onClick={addPicked}>
              <Plus data-icon="inline-start" aria-hidden="true" />
              {pickedRows === 0 ? 'Pilih equipment' : `Tambahkan ${pickedRows} equipment`}
            </Button>
          ) : (
            <Button type="submit" form="equipment-form">
              {mode === 'add' ? 'Tambah Equipment' : 'Simpan Perubahan'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
