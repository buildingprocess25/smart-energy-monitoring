'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  AlertTriangle,
  ArrowLeft,
  CheckCheck,
  CheckCircle2,
  Download,
  Printer,
  Save,
  Trash2,
} from 'lucide-react'
import {
  buildChecklistSheets,
  summarizeChecklist,
  type CheckAnswer,
  type CheckStatus,
  type ChecklistPayload,
  type DocRow,
  type MasterListSettings,
} from '@/lib/checklist'
import type { ChecklistLookupOption } from '@/lib/services/checklist-store'
import { downloadFile } from '@/lib/download'
import { buildXlsx } from '@/lib/xlsx'
import { ChecklistPrintView } from '@/components/checklist/checklist-print-view'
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
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'

const STATUS_OK = 'aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground'
const STATUS_BAD =
  'aria-pressed:border-destructive aria-pressed:bg-destructive aria-pressed:text-destructive-foreground'
const STATUS_NA = 'aria-pressed:border-border aria-pressed:bg-secondary aria-pressed:text-secondary-foreground'

function parseNum(raw: string): number | null {
  if (!raw.trim()) return null
  const n = Number(raw.replace(',', '.'))
  return Number.isFinite(n) ? n : null
}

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

function CheckSectionCard({
  title,
  description,
  items,
  editableLabels = false,
  readOnly,
  onChange,
}: {
  title: string
  description?: string
  items: (CheckAnswer | DocRow)[]
  editableLabels?: boolean
  readOnly: boolean
  onChange: (next: CheckAnswer[]) => void
}) {
  function setItem(id: string, patch: Partial<CheckAnswer>) {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }

  function markAllOk() {
    onChange(items.map((item) => (item.status === '' ? { ...item, status: 'ok' } : item)))
  }

  const hasEmpty = items.some((i) => i.status === '')

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base">{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          {!readOnly && hasEmpty && (
            <Button type="button" variant="outline" size="sm" onClick={markAllOk}>
              <CheckCheck data-icon="inline-start" aria-hidden="true" />
              Isi Kosong dengan OK
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <ol className="flex flex-col divide-y">
          {items.map((item, idx) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 lg:flex-row lg:items-center lg:gap-4"
            >
              <div className="min-w-0 flex-1">
                {editableLabels && !readOnly ? (
                  <div className="flex items-center gap-2">
                    <span className="w-5 shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">
                      {idx + 1}.
                    </span>
                    <Input
                      aria-label={`Label baris ${idx + 1}`}
                      value={item.label}
                      onChange={(e) => setItem(item.id, { label: e.target.value })}
                    />
                  </div>
                ) : (
                  <p className="text-sm font-medium text-foreground">
                    <span className="mr-2 tabular-nums text-muted-foreground">{idx + 1}.</span>
                    {item.label}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center lg:shrink-0">
                <ToggleGroup
                  aria-label={`Status ${item.label}`}
                  variant="outline"
                  spacing={0}
                  value={item.status ? [item.status] : []}
                  onValueChange={(next) => {
                    if (readOnly) return
                    const val = (next[0] ?? '') as CheckStatus
                    setItem(item.id, { status: val })
                  }}
                >
                  <ToggleGroupItem
                    value="ok"
                    disabled={readOnly}
                    className={cn('min-h-11 px-3 sm:min-h-9', STATUS_OK)}
                  >
                    OK
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="not_ok"
                    disabled={readOnly}
                    className={cn('min-h-11 px-3 sm:min-h-9', STATUS_BAD)}
                  >
                    Not OK
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="na"
                    disabled={readOnly}
                    className={cn('min-h-11 px-3 sm:min-h-9', STATUS_NA)}
                  >
                    N/A
                  </ToggleGroupItem>
                </ToggleGroup>

                <Input
                  aria-label={`Keterangan ${item.label}`}
                  disabled={readOnly}
                  placeholder="Keterangan"
                  value={item.note}
                  onChange={(e) => setItem(item.id, { note: e.target.value })}
                  className="sm:w-56"
                />
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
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
  const summary = useMemo(() => summarizeChecklist(draft), [draft])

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
        checklist?: ChecklistPayload & { id: string }
        error?: string
      } | null
      if (!res.ok || !data?.checklist) throw new Error(data?.error ?? 'Checklist gagal disimpan.')

      const { id, info, equipmentChecks, iotChecks, verificationChecks, installDocs, removalDocs, findingsNote, signOff, measurements, photos, tolerances } =
        data.checklist
      const normalized: ChecklistPayload = {
        info,
        equipmentChecks,
        iotChecks,
        verificationChecks,
        installDocs,
        removalDocs,
        findingsNote,
        signOff,
        measurements,
        photos,
        tolerances,
      }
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
    const bytes = buildXlsx(buildChecklistSheets(draft, master))
    downloadFile(bytes, fileNameFor(draft))
    setFeedback({ text: 'File Excel 4 sheet sudah diunduh.', error: false })
  }

  const locationTypeChoices = useMemo(
    () => Array.from(new Set([...master.locationTypes, draft.info.locationType].filter(Boolean))),
    [master.locationTypes, draft.info.locationType]
  )
  const equipmentTypeChoices = useMemo(
    () => Array.from(new Set([...master.equipmentTypes, draft.info.equipmentType].filter(Boolean))),
    [master.equipmentTypes, draft.info.equipmentType]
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
  const equipmentTypeItems = useMemo(
    () => [
      { value: '__empty__', label: 'Pilih jenis equipment' },
      ...equipmentTypeChoices.map((t) => ({ value: t, label: t })),
    ],
    [equipmentTypeChoices]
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
              Cek A-D: {summary.answeredChecks}/{summary.totalChecks}
            </Badge>
            <Badge variant="outline">
              Data ukur: {summary.measurementCount} baris
            </Badge>
            <Badge variant="outline">
              Foto wajib: {summary.requiredPhotosAttached}/{summary.requiredPhotosTotal}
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
              Form Checklist (A-F)
            </TabsTrigger>
            <TabsTrigger value="measurements" className="min-h-10 px-3 sm:min-h-0 sm:px-3.5">
              Data Pengukuran ({draft.measurements.length})
            </TabsTrigger>
            <TabsTrigger value="photos" className="min-h-10 px-3 sm:min-h-0 sm:px-3.5">
              Lampiran Foto ({summary.requiredPhotosAttached}/{summary.requiredPhotosTotal})
            </TabsTrigger>
            <TabsTrigger value="tolerances" className="min-h-10 px-3 sm:min-h-0 sm:px-3.5">
              Parameter Toleransi
            </TabsTrigger>
          </TabsList>

          <TabsContent value="form" className="flex min-w-0 flex-col gap-5">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">A. Informasi Umum</CardTitle>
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

                  <Field label="Lama pengukuran">
                    <Input
                      disabled={readOnly}
                      placeholder="Contoh: 7 x 24 Jam"
                      value={draft.info.duration}
                      onChange={(e) => updateInfo({ duration: e.target.value })}
                    />
                  </Field>

                  <div className="flex min-w-0 flex-col gap-2">
                    <span className="text-sm leading-none font-medium">Jenis equipment</span>
                    <Select
                      disabled={readOnly}
                      items={equipmentTypeItems}
                      value={draft.info.equipmentType || '__empty__'}
                      onValueChange={(val) =>
                        val !== null && updateInfo({ equipmentType: val === '__empty__' ? '' : val })
                      }
                    >
                      <SelectTrigger aria-label="Jenis equipment" className="w-full min-w-0">
                        <SelectValue className="truncate" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {equipmentTypeItems.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>

                  <Field label="Nama equipment">
                    <Input
                      disabled={readOnly}
                      placeholder="Contoh: Chest Freezer CF 460"
                      value={draft.info.equipmentName}
                      onChange={(e) => updateInfo({ equipmentName: e.target.value })}
                    />
                  </Field>

                  <Field label="ID Equipment">
                    <Input
                      disabled={readOnly}
                      placeholder="Contoh: SKG13/2603/132"
                      value={draft.info.equipmentId}
                      onChange={(e) => updateInfo({ equipmentId: e.target.value })}
                    />
                  </Field>

                  <Field label="Kapasitas nameplate (W)">
                    <Input
                      type="number"
                      step="0.1"
                      disabled={readOnly}
                      placeholder="Contoh: 165"
                      value={draft.info.nameplatePowerW ?? ''}
                      onChange={(e) => updateInfo({ nameplatePowerW: parseNum(e.target.value) })}
                    />
                  </Field>

                  <Field label="Arus nameplate (A)">
                    <Input
                      type="number"
                      step="0.01"
                      disabled={readOnly}
                      placeholder="Contoh: 1.5"
                      value={draft.info.nameplateCurrentA ?? ''}
                      onChange={(e) => updateInfo({ nameplateCurrentA: parseNum(e.target.value) })}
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

            <CheckSectionCard
              title="B. Kondisi Equipment"
              description="Pemeriksaan kondisi fisik, nameplate, kabel, dan alarm equipment sebelum pengukuran."
              items={draft.equipmentChecks}
              readOnly={readOnly}
              onChange={(equipmentChecks) => setDraft((prev) => ({ ...prev, equipmentChecks }))}
            />

            <CheckSectionCard
              title="C. Perangkat IoT"
              description="Pastikan pemasangan, polaritas CT, koneksi WiFi, sinkronisasi jam, dan penamaan di dashboard benar."
              items={draft.iotChecks}
              readOnly={readOnly}
              onChange={(iotChecks) => setDraft((prev) => ({ ...prev, iotChecks }))}
            />

            <CheckSectionCard
              title="D. Verifikasi Pengukuran"
              description="Cek cepat parameter tegangan, frekuensi, arus, dan power factor saat alat mulai merekam."
              items={draft.verificationChecks}
              readOnly={readOnly}
              onChange={(verificationChecks) => setDraft((prev) => ({ ...prev, verificationChecks }))}
            />

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <CheckSectionCard
                title="E. Dokumentasi Pemasangan"
                items={draft.installDocs}
                editableLabels
                readOnly={readOnly}
                onChange={(installDocs) => setDraft((prev) => ({ ...prev, installDocs }))}
              />

              <CheckSectionCard
                title="F. Dokumentasi Pelepasan Alat"
                items={draft.removalDocs}
                editableLabels
                readOnly={readOnly}
                onChange={(removalDocs) => setDraft((prev) => ({ ...prev, removalDocs }))}
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Catatan Temuan, Tindak Lanjut, dan Pengesahan</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <Field label="Catatan temuan & tindak lanjut">
                  <Textarea
                    rows={3}
                    disabled={readOnly}
                    placeholder="Tulis temuan abnormalitas, durasi pengukuran, atau tindak lanjut yang diperlukan."
                    value={draft.findingsNote}
                    onChange={(e) => setDraft((prev) => ({ ...prev, findingsNote: e.target.value }))}
                  />
                </Field>

                <Separator />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field label="Petugas Pengukur">
                    <Input
                      disabled={readOnly}
                      placeholder="Nama petugas"
                      value={draft.signOff.officerName}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          signOff: { ...prev.signOff, officerName: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Tim Toko">
                    <Input
                      disabled={readOnly}
                      placeholder="Nama perwakilan toko"
                      value={draft.signOff.storeTeamName}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          signOff: { ...prev.signOff, storeTeamName: e.target.value },
                        }))
                      }
                    />
                  </Field>
                  <Field label="Tanggal Pengesahan">
                    <Input
                      type="date"
                      disabled={readOnly}
                      value={draft.signOff.signedDate}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          signOff: { ...prev.signOff, signedDate: e.target.value },
                        }))
                      }
                    />
                  </Field>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="measurements" className="min-w-0">
            <MeasurementsTab
              rows={draft.measurements}
              tolerances={draft.tolerances}
              equipmentTypes={equipmentTypeChoices}
              defaultAssetId={draft.info.equipmentId}
              defaultEquipmentType={draft.info.equipmentType}
              defaultNameplateCurrentA={draft.info.nameplateCurrentA}
              deviceId={draft.info.deviceId}
              storeCode={draft.info.storeCode}
              readOnly={readOnly}
              onChange={(measurements) => setDraft((prev) => ({ ...prev, measurements }))}
            />
          </TabsContent>

          <TabsContent value="photos" className="min-w-0">
            <PhotosTab
              checklistId={checklistId}
              photos={draft.photos}
              readOnly={readOnly}
              ensureSavedId={persistChecklist}
              onPhotosChange={(photos) => setDraft((prev) => ({ ...prev, photos }))}
            />
          </TabsContent>

          <TabsContent value="tolerances" className="min-w-0">
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2">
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
