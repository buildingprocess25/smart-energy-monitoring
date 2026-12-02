'use client'

import { formState, type EquipmentEntry, type EquipmentForm, type Signature } from '@/lib/checklist-equipment'
import { CheckSectionCard } from '@/components/checklist/check-section-card'
import { Field } from '@/components/form-controls'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

function SignatureFields({
  title,
  value,
  readOnly,
  onChange,
}: {
  title: string
  value: Signature
  readOnly: boolean
  onChange: (next: Signature) => void
}) {
  const signed = value.name.trim() !== '' && value.signedAt.trim() !== ''
  return (
    <fieldset className="flex min-w-0 flex-col gap-3">
      <legend className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
        {title}
        <Badge variant={signed ? 'outline' : 'secondary'} className={cn(signed && 'border-primary/40 text-primary')}>
          {signed ? 'Sudah menyetujui' : 'Belum'}
        </Badge>
      </legend>
      <Field label="Nama">
        <Input
          disabled={readOnly}
          placeholder="Nama lengkap"
          value={value.name}
          onChange={(e) => onChange({ ...value, name: e.target.value })}
        />
      </Field>
      <Field label="Tanggal persetujuan">
        <Input
          type="date"
          disabled={readOnly}
          value={value.signedAt}
          onChange={(e) => onChange({ ...value, signedAt: e.target.value })}
        />
      </Field>
    </fieldset>
  )
}

export function EquipmentFormPanel({
  entry,
  form,
  checklistId,
  readOnly,
  ensureSaved,
  onChange,
}: {
  entry: EquipmentEntry
  form: EquipmentForm
  checklistId: string | null
  readOnly: boolean
  ensureSaved: () => Promise<string | null>
  onChange: (next: EquipmentForm) => void
}) {
  const install = form.kind === 'install'
  const done = formState(form) === 'selesai'
  const photo = { entryId: entry.id, kind: form.kind, checklistId, ensureSaved }

  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        Status form
        <Badge variant={done ? 'outline' : 'secondary'} className={cn(done && 'border-primary/40 text-primary')}>
          {done ? 'Selesai' : 'Open'}
        </Badge>
      </div>

      <CheckSectionCard
        title={install ? 'B. Kondisi Equipment' : 'Kondisi Equipment'}
        description={
          install
            ? 'Pemeriksaan kondisi fisik, nameplate, kabel, dan alarm equipment sebelum pengukuran. Tambahkan foto bila perlu.'
            : 'Dokumentasikan kondisi equipment saat energy meter dilepas, lengkap dengan foto.'
        }
        items={form.equipmentChecks}
        readOnly={readOnly}
        photo={photo}
        onChange={(equipmentChecks) => onChange({ ...form, equipmentChecks })}
      />

      <CheckSectionCard
        title={install ? 'C. Perangkat IoT' : 'Kondisi Alat IoT'}
        description={
          install
            ? 'Pastikan pemasangan, polaritas CT, koneksi WiFi, sinkronisasi jam, dan penamaan di dashboard benar.'
            : 'Dokumentasikan kondisi alat IoT saat dilepas, lengkap dengan foto.'
        }
        items={form.iotChecks}
        readOnly={readOnly}
        photo={photo}
        onChange={(iotChecks) => onChange({ ...form, iotChecks })}
      />

      {install && (
        <CheckSectionCard
          title="D. Verifikasi Pengukuran"
          description="Cek cepat parameter tegangan, frekuensi, arus, dan power factor saat alat mulai merekam."
          items={form.verificationChecks}
          readOnly={readOnly}
          onChange={(verificationChecks) => onChange({ ...form, verificationChecks })}
        />
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Catatan dan Persetujuan</CardTitle>
          <CardDescription>
            Form selesai setelah semua item terjawab dan auditor serta tim toko mengisi nama dan tanggal persetujuan.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <Field label="Catatan temuan dan tindak lanjut">
            <Textarea
              rows={3}
              disabled={readOnly}
              placeholder="Tulis temuan abnormalitas atau tindak lanjut yang diperlukan."
              value={form.findingsNote}
              onChange={(e) => onChange({ ...form, findingsNote: e.target.value })}
            />
          </Field>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <SignatureFields
              title="Auditor"
              value={form.approval.auditor}
              readOnly={readOnly}
              onChange={(auditor) => onChange({ ...form, approval: { ...form.approval, auditor } })}
            />
            <SignatureFields
              title="Tim Toko"
              value={form.approval.storeTeam}
              readOnly={readOnly}
              onChange={(storeTeam) => onChange({ ...form, approval: { ...form.approval, storeTeam } })}
            />
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
