'use client'

import { useState } from 'react'
import { Activity, Plus, Trash2 } from 'lucide-react'
import {
  evaluateMeasurementRow,
  type MeasurementRow,
  type ToleranceConfig,
} from '@/lib/checklist'
import { Field } from '@/components/form-controls'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

interface LivePoint {
  [key: string]: number | string | undefined
}

function nowJakartaLocalInput(): string {
  const parts = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())
  return parts.replace(' ', 'T')
}

function numVal(v: number | null): string {
  return v === null ? '' : String(v)
}

function parseNum(raw: string): number | null {
  if (!raw.trim()) return null
  const n = Number(raw.replace(',', '.'))
  return Number.isFinite(n) ? n : null
}

function CheckBadge({ label, value }: { label: string; value: string | null }) {
  if (!value) {
    return (
      <Badge variant="outline" className="text-muted-foreground">
        {label}: -
      </Badge>
    )
  }
  const ok = value === 'OK'
  return (
    <Badge
      variant="outline"
      className={cn(
        ok ? 'border-primary/40 text-primary' : 'border-destructive/40 bg-destructive/10 text-destructive'
      )}
    >
      {label}: {value}
    </Badge>
  )
}

export function MeasurementsTab({
  rows,
  tolerances,
  equipmentTypes,
  defaultAssetId,
  defaultEquipmentType,
  defaultNameplateCurrentA,
  deviceId,
  storeCode,
  readOnly,
  onChange,
}: {
  rows: MeasurementRow[]
  tolerances: ToleranceConfig
  equipmentTypes: string[]
  defaultAssetId: string
  defaultEquipmentType: string
  defaultNameplateCurrentA: number | null
  deviceId: string
  storeCode: string
  readOnly: boolean
  onChange: (next: MeasurementRow[]) => void
}) {
  const [pulling, setPulling] = useState(false)
  const [pullMessage, setPullMessage] = useState<{ text: string; error: boolean } | null>(null)

  function addBlankRow(prefill?: Partial<MeasurementRow>) {
    const nextRow: MeasurementRow = {
      id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      recordedAt: nowJakartaLocalInput(),
      assetId: defaultAssetId,
      equipmentType: defaultEquipmentType,
      voltageV: null,
      currentA: null,
      powerKw: null,
      powerFactor: null,
      frequencyHz: null,
      energyKwh: null,
      clampCurrentA: null,
      nameplateCurrentA: defaultNameplateCurrentA,
      note: '',
      ...prefill,
    }
    onChange([...rows, nextRow])
  }

  function updateRow(id: string, patch: Partial<MeasurementRow>) {
    onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  }

  function removeRow(id: string) {
    onChange(rows.filter((r) => r.id !== id))
  }

  async function pullLiveReading() {
    if (!deviceId && !storeCode) {
      setPullMessage({
        text: 'Pilih toko atau perangkat IoT di tab Form Checklist dulu agar data bisa ditarik.',
        error: true,
      })
      return
    }
    setPulling(true)
    setPullMessage(null)
    try {
      const endpoint = deviceId
        ? `/api/devices/${encodeURIComponent(deviceId)}/live`
        : `/api/stores/${encodeURIComponent(storeCode)}/live`
      const res = await fetch(endpoint, { cache: 'no-store' })
      if (!res.ok) throw new Error('Data real-time perangkat gagal dibaca.')
      const data = (await res.json()) as {
        points?: LivePoint[]
        sensors?: { phase: string }[]
        offline?: boolean
      }
      const last = data.points?.[data.points.length - 1]
      const phase = data.sensors?.[0]?.phase
      if (!last || !phase) {
        throw new Error(
          data.offline
            ? 'Perangkat sedang offline sehingga belum ada sampel real-time terbaru.'
            : 'Belum ada sampel real-time yang masuk dari perangkat ini.'
        )
      }
      const getMetric = (metric: string): number | null => {
        const val = last[`${phase}_${metric}`]
        return typeof val === 'number' && Number.isFinite(val) ? val : null
      }
      const powerW = getMetric('power')
      const powerKw = powerW !== null ? Math.round((powerW / 1000) * 1000) / 1000 : null
      addBlankRow({
        voltageV: getMetric('voltage'),
        currentA: getMetric('current'),
        powerKw,
        powerFactor: getMetric('powerFactor'),
        frequencyHz: getMetric('frequency'),
        energyKwh: getMetric('energy'),
        note: `Tarik otomatis dari ${deviceId || storeCode} (${phase})`,
      })
      setPullMessage({
        text: `Pembacaan terbaru dari ${deviceId || storeCode} (${phase}) ditambahkan. Lengkapi kolom Arus Clamp Meter untuk verifikasi selisih.`,
        error: false,
      })
    } catch (err) {
      setPullMessage({
        text: err instanceof TypeError ? 'Server tidak bisa dihubungi.' : (err as Error).message,
        error: true,
      })
    } finally {
      setPulling(false)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 rounded-2xl bg-card p-4 ring-1 ring-foreground/10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold text-foreground">
            Data Pengukuran dan Perbandingan Clamp Meter
          </h2>
          <p className="text-xs text-muted-foreground tabular-nums">
            Toleransi aktif: Tegangan {tolerances.nominalVoltageV} V (±{tolerances.voltageTolerancePct}%), Frekuensi{' '}
            {tolerances.nominalFrequencyHz} Hz (±{tolerances.frequencyToleranceHz} Hz), Selisih IoT vs Clamp (±
            {tolerances.clampDiffTolerancePct}%).
          </p>
        </div>

        {!readOnly && (
          <div className="flex flex-wrap items-center gap-2">
            {(deviceId || storeCode) && (
              <Button type="button" variant="outline" disabled={pulling} onClick={pullLiveReading}>
                <Activity data-icon="inline-start" aria-hidden="true" />
                {pulling ? 'Mengambil data' : 'Ambil Data IoT Terakhir'}
              </Button>
            )}
            <Button type="button" onClick={() => addBlankRow()}>
              <Plus data-icon="inline-start" aria-hidden="true" />
              Tambah Baris Ukur
            </Button>
          </div>
        )}
      </div>

      {pullMessage && (
        <p
          role={pullMessage.error ? 'alert' : 'status'}
          aria-live="polite"
          className={cn('text-sm', pullMessage.error ? 'text-destructive' : 'text-primary')}
        >
          {pullMessage.text}
        </p>
      )}

      {rows.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed px-6 py-12 text-center">
          <p className="text-sm font-medium text-foreground">Belum ada baris data pengukuran.</p>
          <p className="max-w-md text-xs text-muted-foreground">
            Tambahkan baris untuk membandingkan pembacaan Energy Meter IoT dengan clamp meter dan batas arus nameplate.
          </p>
          {!readOnly && (
            <Button type="button" variant="outline" size="sm" onClick={() => addBlankRow()}>
              <Plus data-icon="inline-start" aria-hidden="true" />
              Tambah Baris Pertama
            </Button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {rows.map((row, idx) => {
            const ev = evaluateMeasurementRow(row, tolerances)
            return (
              <Card key={row.id}>
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-base tabular-nums">
                        Pengukuran #{idx + 1}
                        {row.assetId ? ` (${row.assetId})` : ''}
                      </CardTitle>
                      <CardDescription>
                        Hasil pengecekan otomatis terhadap parameter toleransi checklist.
                      </CardDescription>
                    </div>
                    {!readOnly && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeRow(row.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 data-icon="inline-start" aria-hidden="true" />
                        Hapus Baris
                      </Button>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <Field label="Tanggal & Jam">
                      <Input
                        type="datetime-local"
                        disabled={readOnly}
                        value={row.recordedAt}
                        onChange={(e) => updateRow(row.id, { recordedAt: e.target.value })}
                      />
                    </Field>
                    <Field label="ID Asset">
                      <Input
                        disabled={readOnly}
                        placeholder="Contoh: AC-001"
                        value={row.assetId}
                        onChange={(e) => updateRow(row.id, { assetId: e.target.value })}
                      />
                    </Field>
                    <div className="flex min-w-0 flex-col gap-2">
                      <span className="text-sm leading-none font-medium">Jenis Equipment</span>
                      {(() => {
                        const eqItems = [
                          { value: '__empty__', label: 'Pilih jenis equipment' },
                          ...Array.from(new Set([...equipmentTypes, row.equipmentType].filter(Boolean))).map((t) => ({
                            value: t,
                            label: t,
                          })),
                        ]
                        return (
                          <Select
                            disabled={readOnly}
                            items={eqItems}
                            value={row.equipmentType || '__empty__'}
                            onValueChange={(val) => {
                              if (val !== null) {
                                updateRow(row.id, { equipmentType: val === '__empty__' ? '' : val })
                              }
                            }}
                          >
                            <SelectTrigger className="w-full min-w-0">
                              <SelectValue className="truncate" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                {eqItems.map((item) => (
                                  <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        )
                      })()}
                    </div>
                    <Field label="Keterangan">
                      <Input
                        disabled={readOnly}
                        placeholder="Catatan kondisi ukur"
                        value={row.note}
                        onChange={(e) => updateRow(row.id, { note: e.target.value })}
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                    <Field label="Tegangan IoT (V)">
                      <Input
                        type="number"
                        step="0.1"
                        disabled={readOnly}
                        value={numVal(row.voltageV)}
                        onChange={(e) => updateRow(row.id, { voltageV: parseNum(e.target.value) })}
                      />
                    </Field>
                    <Field label="Arus IoT (A)">
                      <Input
                        type="number"
                        step="0.01"
                        disabled={readOnly}
                        value={numVal(row.currentA)}
                        onChange={(e) => updateRow(row.id, { currentA: parseNum(e.target.value) })}
                      />
                    </Field>
                    <Field label="Daya IoT (kW)">
                      <Input
                        type="number"
                        step="0.001"
                        disabled={readOnly}
                        value={numVal(row.powerKw)}
                        onChange={(e) => updateRow(row.id, { powerKw: parseNum(e.target.value) })}
                      />
                    </Field>
                    <Field label="Power Factor">
                      <Input
                        type="number"
                        step="0.01"
                        min={0}
                        max={1}
                        disabled={readOnly}
                        value={numVal(row.powerFactor)}
                        onChange={(e) => updateRow(row.id, { powerFactor: parseNum(e.target.value) })}
                      />
                    </Field>
                    <Field label="Frekuensi (Hz)">
                      <Input
                        type="number"
                        step="0.1"
                        disabled={readOnly}
                        value={numVal(row.frequencyHz)}
                        onChange={(e) => updateRow(row.id, { frequencyHz: parseNum(e.target.value) })}
                      />
                    </Field>
                    <Field label="Energi (kWh)">
                      <Input
                        type="number"
                        step="0.01"
                        disabled={readOnly}
                        value={numVal(row.energyKwh)}
                        onChange={(e) => updateRow(row.id, { energyKwh: parseNum(e.target.value) })}
                      />
                    </Field>
                    <Field label="Arus Clamp (A)">
                      <Input
                        type="number"
                        step="0.01"
                        disabled={readOnly}
                        value={numVal(row.clampCurrentA)}
                        onChange={(e) => updateRow(row.id, { clampCurrentA: parseNum(e.target.value) })}
                      />
                    </Field>
                    <Field label="Nameplate (A)">
                      <Input
                        type="number"
                        step="0.01"
                        disabled={readOnly}
                        value={numVal(row.nameplateCurrentA)}
                        onChange={(e) => updateRow(row.id, { nameplateCurrentA: parseNum(e.target.value) })}
                      />
                    </Field>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 rounded-xl bg-muted/40 p-3 text-xs tabular-nums">
                    <span className="font-medium text-foreground">
                      Selisih IoT vs Clamp:{' '}
                      {ev.clampDiffPct === null
                        ? '-'
                        : `${ev.clampDiffPct > 0 ? '+' : ''}${ev.clampDiffPct.toLocaleString('id-ID', {
                            maximumFractionDigits: 2,
                          })}%`}
                    </span>
                    <CheckBadge label="Tegangan" value={ev.voltageCheck} />
                    <CheckBadge label="Frekuensi" value={ev.frequencyCheck} />
                    <CheckBadge label="Arus" value={ev.currentCheck} />
                    <CheckBadge label="Selisih Clamp" value={ev.clampDiffCheck} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
