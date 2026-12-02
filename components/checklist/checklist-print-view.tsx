import { evaluateMeasurementRow, statusLabel } from '@/lib/checklist'
import {
  equipmentTableRows,
  formState,
  itemPhotoSlot,
  type EquipmentEntry,
  type EquipmentForm,
  type StoreChecklistPayload,
} from '@/lib/checklist-equipment'

function fmt(value: number | null, suffix = '') {
  if (value === null) return '-'
  return `${value.toLocaleString('id-ID', { maximumFractionDigits: 2 })}${suffix}`
}

const STATE_LABEL = { belum: 'Belum dibuat', open: 'Open', selesai: 'Selesai' } as const

function CheckTable({ title, rows }: { title: string; rows: readonly { id: string; label: string; status: Parameters<typeof statusLabel>[0]; note: string }[] }) {
  return (
    <section className="break-inside-avoid flex flex-col gap-1.5">
      <h4 className="text-xs font-bold">{title}</h4>
      <table className="w-full border-collapse border text-left">
        <thead>
          <tr className="bg-muted">
            <th className="w-8 border px-2 py-1">No</th>
            <th className="border px-2 py-1">Item</th>
            <th className="w-20 border px-2 py-1">Status</th>
            <th className="border px-2 py-1">Keterangan</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={row.id}>
              <td className="border px-2 py-1 tabular-nums">{idx + 1}</td>
              <td className="border px-2 py-1">{row.label}</td>
              <td className="border px-2 py-1 font-semibold">{statusLabel(row.status) || '-'}</td>
              <td className="border px-2 py-1">{row.note || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

function FormBlock({
  checklistId,
  entry,
  form,
  index,
}: {
  checklistId: string | null
  entry: EquipmentEntry
  form: EquipmentForm
  index: number
}) {
  const install = form.kind === 'install'
  const photos = [...form.equipmentChecks, ...form.iotChecks].filter((c) => c.photo.fileName && checklistId)
  const { auditor, storeTeam } = form.approval

  return (
    <section className="flex flex-col gap-3 border-t pt-4">
      <h3 className="text-sm font-bold">
        {install ? 'Form Pemasangan' : 'Form Pelepasan'} - Equipment {index + 1}:{' '}
        {entry.equipmentName || entry.equipmentType || '-'} ({STATE_LABEL[formState(form)]})
      </h3>
      <CheckTable title={install ? 'B. Kondisi Equipment' : 'Kondisi Equipment'} rows={form.equipmentChecks} />
      <CheckTable title={install ? 'C. Perangkat IoT' : 'Kondisi Alat IoT'} rows={form.iotChecks} />
      {install && <CheckTable title="D. Verifikasi Pengukuran" rows={form.verificationChecks} />}

      {photos.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {photos.map((check) => (
            <figure key={check.id} className="break-inside-avoid border p-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/api/checklists/${encodeURIComponent(checklistId!)}/photos/${encodeURIComponent(itemPhotoSlot(entry.id, form.kind, check.id))}`}
                alt={check.label}
                className="h-28 w-full object-contain"
              />
              <figcaption className="mt-1 text-[10px] leading-tight">{check.label}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className="break-inside-avoid border p-2.5 whitespace-pre-wrap">
        <span className="font-semibold">Catatan temuan: </span>
        {form.findingsNote || '-'}
      </div>

      <div className="break-inside-avoid grid grid-cols-2 gap-8">
        {[
          { role: 'Auditor', sig: auditor },
          { role: 'Tim Toko', sig: storeTeam },
        ].map(({ role, sig }) => (
          <div key={role} className="flex flex-col items-center border p-3">
            <span className="font-semibold">{role}</span>
            <span className="text-muted-foreground">Tanggal: {sig.signedAt || '-'}</span>
            <div className="h-12" />
            <span className="border-t px-6 pt-1">{sig.name || '( .......................... )'}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function ChecklistPrintView({
  checklistId,
  draft,
}: {
  checklistId: string | null
  draft: StoreChecklistPayload
}) {
  const rows = equipmentTableRows(draft.equipment)
  const uploadedPhotos = draft.attachments.filter((a) => Boolean(a.fileName && checklistId))

  return (
    <div className="hidden text-xs text-foreground print:flex print:flex-col print:gap-5">
      <header className="border-b pb-3">
        <h1 className="text-lg font-bold tracking-tight">FORM CHECKLIST PENGUKURAN ENERGI IoT</h1>
        <p className="text-muted-foreground">
          {draft.info.locationName || '-'} · {draft.info.locationType}
          {draft.info.deviceId ? ` · Perangkat ${draft.info.deviceId}` : ''}
        </p>
      </header>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-bold">A. Informasi Toko</h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 border p-3">
          <div><span className="text-muted-foreground">Nama lokasi:</span> {draft.info.locationName || '-'}</div>
          <div><span className="text-muted-foreground">Tipe lokasi:</span> {draft.info.locationType || '-'}</div>
          <div><span className="text-muted-foreground">Tanggal pengukuran:</span> {draft.info.measurementDate || '-'}</div>
          <div><span className="text-muted-foreground">Jam mulai:</span> {draft.info.startTime || '-'}</div>
          <div><span className="text-muted-foreground">Nama petugas:</span> {draft.info.officerName || '-'}</div>
          <div><span className="text-muted-foreground">Tujuan:</span> {draft.info.purpose || '-'}</div>
        </div>
      </section>

      <section className="break-inside-avoid flex flex-col gap-1.5">
        <h2 className="text-sm font-bold">Daftar Equipment</h2>
        <table className="w-full border-collapse border text-left">
          <thead>
            <tr className="bg-muted">
              <th className="w-8 border px-2 py-1">No</th>
              <th className="border px-2 py-1">Jenis</th>
              <th className="border px-2 py-1">Nama</th>
              <th className="border px-2 py-1">ID</th>
              <th className="border px-2 py-1">Nameplate</th>
              <th className="border px-2 py-1">Alat IoT</th>
              <th className="border px-2 py-1">Lama</th>
              <th className="border px-2 py-1">Pemasangan</th>
              <th className="border px-2 py-1">Pelepasan</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={row.id}>
                <td className="border px-2 py-1 tabular-nums">{idx + 1}</td>
                <td className="border px-2 py-1">{row.equipmentType || '-'}</td>
                <td className="border px-2 py-1">{row.equipmentName || '-'}</td>
                <td className="border px-2 py-1">{row.equipmentId || '-'}</td>
                <td className="border px-2 py-1 tabular-nums">
                  {fmt(draft.equipment[idx].nameplatePowerW, ' W')} / {fmt(draft.equipment[idx].nameplateCurrentA, ' A')}
                </td>
                <td className="border px-2 py-1">{row.iotDeviceId || '-'}</td>
                <td className="border px-2 py-1">{row.duration || '-'}</td>
                <td className="border px-2 py-1">{STATE_LABEL[row.install]}</td>
                <td className="border px-2 py-1">{STATE_LABEL[row.removal]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {draft.equipment.map((entry, index) => (
        <div key={entry.id} className="flex flex-col gap-4">
          {entry.install && <FormBlock checklistId={checklistId} entry={entry} form={entry.install} index={index} />}
          {entry.removal && <FormBlock checklistId={checklistId} entry={entry} form={entry.removal} index={index} />}
        </div>
      ))}

      {draft.measurements.length > 0 && (
        <section className="break-inside-avoid flex flex-col gap-1.5">
          <h2 className="text-sm font-bold">Data Pengukuran dan Perbandingan Clamp Meter</h2>
          <p className="text-muted-foreground">
            Toleransi: Tegangan {draft.tolerances.nominalVoltageV} V (±{draft.tolerances.voltageTolerancePct}%),
            Frekuensi {draft.tolerances.nominalFrequencyHz} Hz (±{draft.tolerances.frequencyToleranceHz} Hz),
            Selisih Clamp (±{draft.tolerances.clampDiffTolerancePct}%).
          </p>
          <table className="w-full border-collapse border text-left tabular-nums">
            <thead>
              <tr className="bg-muted">
                <th className="border px-1.5 py-1">No</th>
                <th className="border px-1.5 py-1">Waktu</th>
                <th className="border px-1.5 py-1">Asset</th>
                <th className="border px-1.5 py-1">V</th>
                <th className="border px-1.5 py-1">A IoT</th>
                <th className="border px-1.5 py-1">kW</th>
                <th className="border px-1.5 py-1">PF</th>
                <th className="border px-1.5 py-1">Hz</th>
                <th className="border px-1.5 py-1">A Clamp</th>
                <th className="border px-1.5 py-1">Selisih</th>
                <th className="border px-1.5 py-1">Cek V/Hz/A/Clamp</th>
              </tr>
            </thead>
            <tbody>
              {draft.measurements.map((row, idx) => {
                const ev = evaluateMeasurementRow(row, draft.tolerances)
                return (
                  <tr key={row.id}>
                    <td className="border px-1.5 py-1">{idx + 1}</td>
                    <td className="border px-1.5 py-1">{row.recordedAt || '-'}</td>
                    <td className="border px-1.5 py-1">{row.assetId || '-'}</td>
                    <td className="border px-1.5 py-1">{fmt(row.voltageV)}</td>
                    <td className="border px-1.5 py-1">{fmt(row.currentA)}</td>
                    <td className="border px-1.5 py-1">{fmt(row.powerKw)}</td>
                    <td className="border px-1.5 py-1">{fmt(row.powerFactor)}</td>
                    <td className="border px-1.5 py-1">{fmt(row.frequencyHz)}</td>
                    <td className="border px-1.5 py-1">{fmt(row.clampCurrentA)}</td>
                    <td className="border px-1.5 py-1">{fmt(ev.clampDiffPct, '%')}</td>
                    <td className="border px-1.5 py-1">
                      {[ev.voltageCheck, ev.frequencyCheck, ev.currentCheck, ev.clampDiffCheck]
                        .map((v) => v ?? '-')
                        .join(' / ')}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>
      )}

      <section className="break-inside-avoid flex flex-col gap-2">
        <h2 className="text-sm font-bold">
          Lampiran Foto ({uploadedPhotos.length} foto)
        </h2>
        {uploadedPhotos.length === 0 ? (
          <p className="text-muted-foreground">Belum ada foto yang diunggah.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {uploadedPhotos.map((photo) => (
              <figure key={photo.id} className="break-inside-avoid border p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/api/checklists/${encodeURIComponent(checklistId!)}/photos/${encodeURIComponent(photo.id)}`}
                  alt={photo.category || 'Foto lampiran'}
                  className="h-40 w-full object-contain"
                />
                <figcaption className="mt-1.5">
                  <span className="block font-semibold">{photo.category || '-'}</span>
                  <span className="text-muted-foreground">
                    {[photo.caption, photo.takenAt].filter(Boolean).join(' · ') || '-'}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
