'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  Printer,
  Save,
  Trash2,
} from 'lucide-react'
import type { MasterListSettings } from '@/lib/checklist'
import {
  buildStoreChecklistSheets,
  canStartRemoval,
  createEquipmentEntry,
  createEquipmentForm,
  summarizeStoreChecklist,
  type EquipmentForm,
  type FormKind,
  type StoreChecklistPayload as ChecklistPayload,
} from '@/lib/checklist-equipment'
import type { ChecklistLookupOption } from '@/lib/services/checklist-store'
import { downloadFile } from '@/lib/download'
import { buildXlsx } from '@/lib/xlsx'
import { ChecklistPrintView } from '@/components/checklist/checklist-print-view'
import { EquipmentDialog, type EquipmentDraft } from '@/components/checklist/equipment-dialog'
import { EquipmentFormPanel } from '@/components/checklist/equipment-form-panel'
import { EquipmentTable, type ActiveForm } from '@/components/checklist/equipment-table'
import { MeasurementsTab } from '@/components/checklist/measurements-tab'
import { PhotosTab } from '@/components/checklist/photos-tab'
import { Field } from '@/components/form-controls'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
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
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'

const STATUS_OK = 'aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground'

function fileNameFor(draft: ChecklistPayload): string {
  const base = [
    'checklist-pengukuran-iot',
    draft.info.storeCode || draft.info.locationName || 'baru',
    draft.info.measurementDate,
  ]
    .filter(Boolean)
    .join('-')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
  return `${base || 'checklist-pengukuran-iot'}.xlsx`
}

function newEntryId(): string {
  return crypto.randomUUID().replace(/-/g, '').slice(0, 12)
}

export function ChecklistEditor({
  initialId,
  initialData,
  master,
  lookup,
  canEdit,
  storeReady,
}: {
  initialId: string | null
  initialData: ChecklistPayload
  master: MasterListSettings
  lookup: ChecklistLookupOption
  canEdit: boolean
  storeReady: boolean
}) {
  const router = useRouter()
  const [checklistId, setChecklistId] = useState<string | null>(initialId)
  const [draft, setDraft] = useState<ChecklistPayload>(initialData)
  const [savedSnapshot, setSavedSnapshot] = useState<string>(() => JSON.stringify(initialData))
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null)

  const readOnly = !canEdit || !storeReady
  const dirty = useMemo(() => JSON.stringify(draft) !== savedSnapshot, [draft, savedSnapshot])
  const summary = useMemo(() => summarizeStoreChecklist(draft), [draft])
  const [active, setActive] = useState<ActiveForm | null>(null)
  const [equipmentDialog, setEquipmentDialog] = useState<{ mode: 'add' } | { mode: 'edit'; id: string } | null>(null)

  useEffect(() => {
    if (!dirty) return
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [dirty])

  function updateInfo(patch: Partial<ChecklistPayload['info']>) {
    setDraft((prev) => ({ ...prev, info: { ...prev.info, ...patch } }))
  }

  async function persistChecklist(): Promise<string | null> {
    if (!draft.info.locationName.trim()) {
      setFeedback({ text: 'Nama lokasi wajib diisi sebelum menyimpan.', error: true })
      return null
    }
    setSaving(true)
    setFeedback(null)
    try {
      const url = checklistId ? `/api/checklists/${encodeURIComponent(checklistId)}` : '/api/checklists'
      const method = checklistId ? 'PATCH' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      })
      const data = (await res.json().catch(() => null)) as {
        checklist?: ChecklistPayload & { id: string; createdAt: string; updatedAt: string; createdBy: string; updatedBy: string }
        error?: string
      } | null
      if (!res.ok || !data?.checklist) throw new Error(data?.error ?? 'Checklist gagal disimpan.')

      const { id, createdAt, updatedAt, createdBy, updatedBy, ...normalized } = data.checklist
      void createdAt
      void updatedAt
      void createdBy
      void updatedBy
      setDraft(normalized)
      setSavedSnapshot(JSON.stringify(normalized))
      setFeedback({ text: 'Checklist tersimpan.', error: false })
      if (!checklistId) {
        setChecklistId(id)
        router.replace(`/checklist/${encodeURIComponent(id)}`)
      } else {
        router.refresh()
      }
      return id
    } catch (err) {
      setFeedback({
        text: err instanceof TypeError ? 'Server tidak bisa dihubungi. Coba lagi.' : (err as Error).message,
        error: true,
      })
      return null
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!checklistId) return
    setDeleting(true)
    setFeedback(null)
    try {
      const res = await fetch(`/api/checklists/${encodeURIComponent(checklistId)}`, { method: 'DELETE' })
      const data = (await res.json().catch(() => null)) as { error?: string } | null
      if (!res.ok) throw new Error(data?.error ?? 'Checklist gagal dihapus.')
      setConfirmDelete(false)
      router.push('/checklist')
      router.refresh()
    } catch (err) {
      setFeedback({
        text: err instanceof TypeError ? 'Server tidak bisa dihubungi.' : (err as Error).message,
        error: true,
      })
      setDeleting(false)
    }
  }

  function handleExportExcel() {
    const bytes = buildXlsx(buildStoreChecklistSheets(draft, master))
    downloadFile(bytes, fileNameFor(draft))
    setFeedback({ text: 'File Excel 4 sheet sudah diunduh.', error: false })
  }

  async function ensureSaved(): Promise<string | null> {
    return checklistId && !dirty ? checklistId : persistChecklist()
  }

  function updateEquipment(equipment: ChecklistPayload['equipment']) {
    setDraft((prev) => ({ ...prev, equipment }))
  }

  function addEquipments(drafts: EquipmentDraft[]) {
    const created = drafts.map((d) => ({ ...createEquipmentEntry(newEntryId()), ...d }))
    updateEquipment([...draft.equipment, ...created].slice(0, 50))
    setEquipmentDialog(null)
  }

  function saveEquipment(id: string, next: EquipmentDraft) {
    updateEquipment(draft.equipment.map((e) => (e.id === id ? { ...e, ...next } : e)))
    setEquipmentDialog(null)
  }

  function openForm(entryId: string, kind: FormKind) {
    setDraft((prev) => ({
      ...prev,
      equipment: prev.equipment.map((e) => {
        if (e.id !== entryId) return e
        if (kind === 'install') return e.install ? e : { ...e, install: createEquipmentForm('install') }
        return e.removal || !canStartRemoval(e) ? e : { ...e, removal: createEquipmentForm('removal') }
      }),
    }))
    setActive({ entryId, kind })
  }

  function updateForm(entryId: string, form: EquipmentForm) {
    setDraft((prev) => ({
      ...prev,
      equipment: prev.equipment.map((e) =>
        e.id === entryId ? (form.kind === 'install' ? { ...e, install: form } : { ...e, removal: form }) : e
      ),
    }))
  }

  const activeEntry = active ? draft.equipment.find((e) => e.id === active.entryId) : undefined
  const activeFormData = activeEntry && active ? (active.kind === 'install' ? activeEntry.install : activeEntry.removal) : null
  const measurementEntry = activeEntry ?? draft.equipment[0]
  const editingEntry =
    equipmentDialog?.mode === 'edit' ? draft.equipment.find((e) => e.id === equipmentDialog.id) : undefined
  const storeDevices = lookup.devices.filter(
    (d) => draft.info.storeCode && d.storeCode.toUpperCase() === draft.info.storeCode.toUpperCase()
  )
  const defaultDeviceId = draft.info.deviceId || (storeDevices.length === 1 ? storeDevices[0].id : '')
  const blankDraft: EquipmentDraft = {
    equipmentType: '',
    equipmentName: '',
    equipmentId: '',
    nameplatePowerW: null,
    nameplateCurrentA: null,
    iotDeviceId: defaultDeviceId,
    duration: '7 x 24 Jam',
  }

  const locationTypeChoices = useMemo(
    () => Array.from(new Set([...master.locationTypes, draft.info.locationType].filter(Boolean))),
    [master.locationTypes, draft.info.locationType]
  )
  const equipmentTypeChoices = useMemo(
    () => Array.from(new Set([...master.equipmentTypes, ...draft.equipment.map((e) => e.equipmentType)].filter(Boolean))),
    [master.equipmentTypes, draft.equipment]
  )
  const storeSelectItems = useMemo(
    () => [
      { value: '__manual__', label: 'Isi lokasi manual' },
      ...lookup.stores.map((s) => ({ value: s.code, label: `${s.code} - ${s.name} (${s.branch})` })),
    ],
    [lookup.stores]
  )
  const deviceSelectItems = useMemo(
    () => [
      { value: '__none__', label: 'Belum ditautkan' },
      ...lookup.devices.map((d) => ({ value: d.id, label: `${d.id} (${d.name})` })),
    ],
    [lookup.devices]
  )
  const locationTypeItems = useMemo(
    () => locationTypeChoices.map((t) => ({ value: t, label: t })),
    [locationTypeChoices]
  )
  return (
    <>
      <div className="flex min-w-0 flex-col gap-6 print:hidden">
        <div className="flex flex-col gap-4 border-b pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-1">
              <Link
                href="/checklist"
                className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                Kembali ke daftar checklist
              </Link>
              <h1 className="truncate text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {draft.info.locationName || 'Checklist Pengukuran Baru'}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button type="button" variant="outline" onClick={handleExportExcel}>
                <Download data-icon="inline-start" aria-hidden="true" />
                Unduh Excel
              </Button>
              <Button type="button" variant="outline" onClick={() => window.print()}>
                <Printer data-icon="inline-start" aria-hidden="true" />
                Cetak / PDF
              </Button>
              {canEdit && storeReady && (
                <Button type="button" disabled={saving || deleting} onClick={() => persistChecklist()}>
                  <Save data-icon="inline-start" aria-hidden="true" />
                  {saving ? 'Menyimpan' : 'Simpan'}
                </Button>
              )}
              {canEdit && checklistId && (
                <Button
                  type="button"
                  variant="outline"
                  disabled={saving || deleting}
                  onClick={() => setConfirmDelete(true)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 data-icon="inline-start" aria-hidden="true" />
                  Hapus
                </Button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums">
            {summary.status === 'issues' ? (
              <Badge variant="outline" className="gap-1 border-destructive/40 text-destructive">
                <AlertTriangle className="size-3" aria-hidden="true" />
                Ada temuan ({summary.notOkChecks + summary.abnormalMeasurements})
              </Badge>
            ) : summary.status === 'complete' ? (
              <Badge variant="outline" className="gap-1 border-primary/40 text-primary">
                <CheckCircle2 className="size-3" aria-hidden="true" />
                Lengkap
              </Badge>
            ) : (
              <Badge variant="secondary">Draf</Badge>
            )}
            <Badge variant="outline">
              Pasang: {summary.installDone}/{summary.equipmentCount}
            </Badge>
            <Badge variant="outline">
              Lepas: {summary.removalDone}/{summary.removalCount}
            </Badge>
            <Badge variant="outline">
              Data ukur: {summary.measurementCount} baris
            </Badge>
            <Badge variant="outline">
              Foto: {summary.photoCount}
            </Badge>
            {!canEdit && <Badge variant="secondary">Mode baca saja</Badge>}
            {dirty && canEdit && <span className="font-medium text-warning">Ada perubahan belum disimpan</span>}
          </div>

          {!storeReady && (
            <p role="alert" className="text-sm text-warning">
              Penyimpanan server (REPORT_DATA_DIR) belum aktif. Form hanya bisa diisi sementara dan diunduh ke Excel.
            </p>
          )}
          {feedback && (
            <p
              role={feedback.error ? 'alert' : 'status'}
              aria-live="polite"
              className={cn('text-sm', feedback.error ? 'text-destructive' : 'text-primary')}
            >
              {feedback.text}
            </p>
          )}
        </div>

        <Tabs defaultValue="form" className="min-w-0 gap-5">
          <TabsList className="grid h-auto w-full grid-cols-2 gap-1 sm:inline-flex sm:w-fit group-data-horizontal/tabs:h-auto sm:group-data-horizontal/tabs:h-10">
            <TabsTrigger value="form" className="min-h-10 px-3 sm:min-h-0 sm:px-3.5">
              Peralatan ({draft.equipment.length})
            </TabsTrigger>
            <TabsTrigger value="measurements" className="min-h-10 px-3 sm:min-h-0 sm:px-3.5">
              Data Pengukuran ({draft.measurements.length})
            </TabsTrigger>
            <TabsTrigger value="photos" className="min-h-10 px-3 sm:min-h-0 sm:px-3.5">
              Lampiran Foto ({draft.attachments.filter((a) => a.fileName).length})
            </TabsTrigger>
            <TabsTrigger value="tolerances" className="min-h-10 px-3 sm:min-h-0 sm:px-3.5">
              Parameter Toleransi
            </TabsTrigger>
          </TabsList>

          <TabsContent value="form" className="flex min-w-0 flex-col gap-5">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">A. Informasi Toko</CardTitle>
                <CardDescription>
                  Pilih toko atau perangkat dari portal untuk isi cepat, atau ketik langsung untuk DC dan kantor cabang.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                {!readOnly && (lookup.stores.length > 0 || lookup.devices.length > 0) && (
                  <div className="grid grid-cols-1 gap-3 rounded-xl bg-muted/40 p-3 sm:grid-cols-2">
                    <div className="flex min-w-0 flex-col gap-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        Isi cepat dari toko portal (opsional)
                      </span>
                      <Select
                        items={storeSelectItems}
                        value={draft.info.storeCode || '__manual__'}
                        onValueChange={(code) => {
                          if (!code || code === '__manual__') {
                            updateInfo({ storeCode: '' })
                            return
                          }
                          const chosen = lookup.stores.find((s) => s.code === code)
                          if (chosen) {
                            updateInfo({
                              storeCode: chosen.code,
                              locationName: `${chosen.code} - ${chosen.name}`,
                              deviceId: chosen.deviceId || draft.info.deviceId,
                            })
                          }
                        }}
                      >
                        <SelectTrigger aria-label="Pilih toko portal" className="w-full min-w-0 bg-background">
                          <SelectValue className="truncate" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {storeSelectItems.map((item) => (
                              <SelectItem key={item.value} value={item.value}>
                                {item.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex min-w-0 flex-col gap-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        Tautkan perangkat IoT (untuk tarik data live &amp; akses GS)
                      </span>
                      <Select
                        items={deviceSelectItems}
                        value={draft.info.deviceId || '__none__'}
                        onValueChange={(devId) => {
                          if (!devId || devId === '__none__') {
                            updateInfo({ deviceId: '' })
                            return
                          }
                          const chosen = lookup.devices.find((d) => d.id === devId)
                          updateInfo({
                            deviceId: devId,
                            storeCode: chosen?.storeCode || draft.info.storeCode,
                          })
                        }}
                      >
                        <SelectTrigger aria-label="Pilih perangkat IoT" className="w-full min-w-0 bg-background">
                          <SelectValue className="truncate" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {deviceSelectItems.map((item) => (
                              <SelectItem key={item.value} value={item.value}>
                                {item.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="flex min-w-0 flex-col gap-2">
                    <span className="text-sm leading-none font-medium">Tipe lokasi</span>
                    <Select
                      disabled={readOnly}
                      items={locationTypeItems}
                      value={draft.info.locationType}
                      onValueChange={(val) => val && updateInfo({ locationType: val })}
                    >
                      <SelectTrigger aria-label="Tipe lokasi" className="w-full min-w-0">
                        <SelectValue className="truncate" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {locationTypeItems.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="sm:col-span-2">
                    <Field label="Nama lokasi (toko / DC / cabang) *">
                      <Input
                        required
                        disabled={readOnly}
                        placeholder="Contoh: KG13 - Toko Rasuna Said 38"
                        value={draft.info.locationName}
                        onChange={(e) => updateInfo({ locationName: e.target.value })}
                      />
                    </Field>
                  </div>

                  <Field label="Tanggal pengukuran">
                    <Input
                      type="date"
                      disabled={readOnly}
                      value={draft.info.measurementDate}
                      onChange={(e) => updateInfo({ measurementDate: e.target.value })}
                    />
                  </Field>

                  <Field label="Jam mulai">
                    <Input
                      type="time"
                      disabled={readOnly}
                      value={draft.info.startTime}
                      onChange={(e) => updateInfo({ startTime: e.target.value })}
                    />
                  </Field>

                  <Field label="Nama petugas">
                    <Input
                      list="checklist-officers-list"
                      disabled={readOnly}
                      placeholder="Nama petugas pengukur"
                      value={draft.info.officerName}
                      onChange={(e) => updateInfo({ officerName: e.target.value })}
                    />
                    <datalist id="checklist-officers-list">
                      {master.officers.map((name) => (
                        <option key={name} value={name} />
                      ))}
                    </datalist>
                  </Field>

                  <div className="sm:col-span-2 lg:col-span-3">
                    <Field label="Tujuan & rencana durasi pengukuran">
                      <Input
                        disabled={readOnly}
                        placeholder="Contoh: Pengukuran konsumsi energi equipment"
                        value={draft.info.purpose}
                        onChange={(e) => updateInfo({ purpose: e.target.value })}
                      />
                    </Field>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Daftar Equipment</CardTitle>
                <CardDescription>
                  Tambahkan equipment dari audit SPARTA toko ini atau isi manual, lalu buka form pemasangan. Form pelepasan
                  terbuka setelah form pemasangan equipment itu selesai.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EquipmentTable
                  equipment={draft.equipment}
                  readOnly={readOnly}
                  onAdd={() => setEquipmentDialog({ mode: 'add' })}
                  onEdit={(id) => setEquipmentDialog({ mode: 'edit', id })}
                  onDelete={(id) => updateEquipment(draft.equipment.filter((e) => e.id !== id))}
                  onOpenForm={openForm}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="measurements" className="min-w-0">
            <MeasurementsTab
              rows={draft.measurements}
              tolerances={draft.tolerances}
              equipmentTypes={equipmentTypeChoices}
              defaultAssetId={measurementEntry?.equipmentId ?? ''}
              defaultEquipmentType={measurementEntry?.equipmentType ?? ''}
              defaultNameplateCurrentA={measurementEntry?.nameplateCurrentA ?? null}
              deviceId={measurementEntry?.iotDeviceId || draft.info.deviceId}
              storeCode={draft.info.storeCode}
              readOnly={readOnly}
              onChange={(measurements) => setDraft((prev) => ({ ...prev, measurements }))}
            />
          </TabsContent>

          <TabsContent value="photos" className="min-w-0">
            <PhotosTab
              checklistId={checklistId}
              attachments={draft.attachments}
              categories={master.photoCategories}
              readOnly={readOnly}
              ensureSaved={ensureSaved}
              onChange={(update) => setDraft((prev) => ({ ...prev, attachments: update(prev.attachments) }))}
            />
          </TabsContent>

          <TabsContent value="tolerances" className="min-w-0">
            <Card>
              <CardHeader>
                <div className="flex flex-col items-start gap-3">
                  <div>
                    <CardTitle className="text-base">Parameter Toleransi Checklist Ini</CardTitle>
                    <CardDescription>
                      Mengatur batas pengecekan otomatis pada tab Data Pengukuran untuk checklist ini.
                    </CardDescription>
                  </div>
                  {!readOnly && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setDraft((prev) => ({ ...prev, tolerances: { ...master.tolerances } }))
                      }
                    >
                      Pakai Default Master List
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-foreground">Tegangan nominal (V)</span>
                  <ToggleGroup
                    variant="outline"
                    spacing={0}
                    value={[String(draft.tolerances.nominalVoltageV)]}
                    onValueChange={(next) => {
                      const val = Number(next[0])
                      if ((val === 220 || val === 380) && !readOnly) {
                        setDraft((prev) => ({
                          ...prev,
                          tolerances: { ...prev.tolerances, nominalVoltageV: val },
                        }))
                      }
                    }}
                  >
                    <ToggleGroupItem
                      value="220"
                      disabled={readOnly}
                      className={cn('min-h-11 sm:min-h-9', STATUS_OK)}
                    >
                      220 V (1 Fasa)
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="380"
                      disabled={readOnly}
                      className={cn('min-h-11 sm:min-h-9', STATUS_OK)}
                    >
                      380 V (3 Fasa)
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <Field label="Toleransi tegangan (± %)">
                    <Input
                      type="number"
                      step="0.1"
                      min={0}
                      max={50}
                      disabled={readOnly}
                      value={draft.tolerances.voltageTolerancePct}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          tolerances: { ...prev.tolerances, voltageTolerancePct: Number(e.target.value) || 0 },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Frekuensi nominal (Hz)">
                    <Input
                      type="number"
                      step="0.1"
                      min={1}
                      max={100}
                      disabled={readOnly}
                      value={draft.tolerances.nominalFrequencyHz}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          tolerances: { ...prev.tolerances, nominalFrequencyHz: Number(e.target.value) || 50 },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Toleransi frekuensi (± Hz)">
                    <Input
                      type="number"
                      step="0.1"
                      min={0}
                      max={10}
                      disabled={readOnly}
                      value={draft.tolerances.frequencyToleranceHz}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          tolerances: { ...prev.tolerances, frequencyToleranceHz: Number(e.target.value) || 0 },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Toleransi selisih IoT vs Clamp (± %)">
                    <Input
                      type="number"
                      step="0.1"
                      min={0}
                      max={50}
                      disabled={readOnly}
                      value={draft.tolerances.clampDiffTolerancePct}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          tolerances: { ...prev.tolerances, clampDiffTolerancePct: Number(e.target.value) || 0 },
                        }))
                      }
                    />
                  </Field>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {equipmentDialog && (equipmentDialog.mode === 'add' || editingEntry) && (
          <EquipmentDialog
            key={equipmentDialog.mode === 'edit' ? equipmentDialog.id : 'new'}
            mode={equipmentDialog.mode}
            initial={editingEntry ?? blankDraft}
            storeCode={draft.info.storeCode}
            defaultDeviceId={defaultDeviceId}
            catalog={lookup.equipmentTypes}
            localTypes={master.equipmentTypes}
            devices={lookup.devices}
            onClose={() => setEquipmentDialog(null)}
            onSave={(next) => editingEntry && saveEquipment(editingEntry.id, next)}
            onAddMany={addEquipments}
          />
        )}

        <Dialog open={Boolean(active && activeEntry && activeFormData)} onOpenChange={(next) => !next && setActive(null)}>
          <DialogContent className="sm:max-w-4xl">
            {activeEntry && activeFormData && (
              <>
                <DialogHeader>
                  <DialogTitle>
                    Form {activeFormData.kind === 'install' ? 'Pemasangan' : 'Pelepasan'} Energy Meter
                  </DialogTitle>
                  <DialogDescription>
                    {[activeEntry.equipmentName || activeEntry.equipmentType, activeEntry.equipmentId, activeEntry.iotDeviceId]
                      .filter(Boolean)
                      .join(' · ') || 'Equipment'}
                  </DialogDescription>
                </DialogHeader>
                <EquipmentFormPanel
                  key={`${activeEntry.id}-${activeFormData.kind}`}
                  entry={activeEntry}
                  form={activeFormData}
                  checklistId={checklistId}
                  readOnly={readOnly}
                  ensureSaved={ensureSaved}
                  onChange={(form) => updateForm(activeEntry.id, form)}
                />
                <DialogFooter>
                  <DialogClose render={<Button type="button" variant="outline" />}>Tutup</DialogClose>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>

        <Dialog open={confirmDelete} onOpenChange={(next) => !deleting && setConfirmDelete(next)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Hapus checklist ini?</DialogTitle>
              <DialogDescription>
                Data checklist {draft.info.locationName} beserta seluruh lampiran fotonya akan dihapus permanen.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" disabled={deleting} />}>
                Batal
              </DialogClose>
              <Button type="button" variant="destructive" disabled={deleting} onClick={handleDelete}>
                {deleting ? 'Menghapus' : 'Hapus Permanen'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <ChecklistPrintView checklistId={checklistId} draft={draft} />
    </>
  )
}
