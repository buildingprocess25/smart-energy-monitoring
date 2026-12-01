import {
  PHOTO_SLOTS,
  evaluateMeasurementRow,
  statusLabel,
  summarizeChecklist,
  type ChecklistPayload,
} from '@/lib/checklist'

function fmt(value: number | null, suffix = '') {
  if (value === null) return '-'
  return `${value.toLocaleString('id-ID', { maximumFractionDigits: 2 })}${suffix}`
}

export function ChecklistPrintView({
  checklistId,
  draft,
}: {
  checklistId: string | null
  draft: ChecklistPayload
}) {
  const summary = summarizeChecklist(draft)
  const photoMap = new Map(draft.photos.map((p) => [p.slotId, p]))
  const uploadedPhotos = PHOTO_SLOTS.filter((s) => Boolean(photoMap.get(s.id)?.fileName && checklistId))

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
        <h2 className="text-sm font-bold">A. Informasi Umum</h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 border p-3">
          <div><span className="text-muted-foreground">Nama lokasi:</span> {draft.info.locationName || '-'}</div>
          <div><span className="text-muted-foreground">Tipe lokasi:</span> {draft.info.locationType || '-'}</div>
          <div><span className="text-muted-foreground">Tanggal pengukuran:</span> {draft.info.measurementDate || '-'}</div>
          <div><span className="text-muted-foreground">Jam mulai / Lama:</span> {draft.info.startTime || '-'} / {draft.info.duration || '-'}</div>
          <div><span className="text-muted-foreground">Jenis equipment:</span> {draft.info.equipmentType || '-'}</div>
          <div><span className="text-muted-foreground">Nama equipment:</span> {draft.info.equipmentName || '-'}</div>
          <div><span className="text-muted-foreground">ID Equipment:</span> {draft.info.equipmentId || '-'}</div>
          <div><span className="text-muted-foreground">Nameplate:</span> {fmt(draft.info.nameplatePowerW, ' W')} / {fmt(draft.info.nameplateCurrentA, ' A')}</div>
          <div><span className="text-muted-foreground">Nama petugas:</span> {draft.info.officerName || '-'}</div>
          <div><span className="text-muted-foreground">Tujuan:</span> {draft.info.purpose || '-'}</div>
        </div>
      </section>

      {[
        { title: 'B. Kondisi Equipment', rows: draft.equipmentChecks },
        { title: 'C. Perangkat IoT', rows: draft.iotChecks },
        { title: 'D. Verifikasi Pengukuran', rows: draft.verificationChecks },
        { title: 'E. Dokumentasi Pemasangan', rows: draft.installDocs },
        { title: 'F. Dokumentasi Pelepasan Alat', rows: draft.removalDocs },
      ].map((section) => (
        <section key={section.title} className="break-inside-avoid flex flex-col gap-1.5">
          <h2 className="text-sm font-bold">{section.title}</h2>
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
              {section.rows.map((row, idx) => (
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

      <section className="break-inside-avoid flex flex-col gap-1.5">
        <h2 className="text-sm font-bold">Catatan Temuan dan Tindak Lanjut</h2>
        <div className="min-h-14 border p-2.5 whitespace-pre-wrap">{draft.findingsNote || '-'}</div>
      </section>

      <section className="break-inside-avoid flex flex-col gap-2">
        <h2 className="text-sm font-bold">
          Lampiran Foto ({summary.requiredPhotosAttached} dari {summary.requiredPhotosTotal} foto wajib)
        </h2>
        {uploadedPhotos.length === 0 ? (
          <p className="text-muted-foreground">Belum ada foto yang diunggah.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {uploadedPhotos.map((slot) => {
              const entry = photoMap.get(slot.id)
              return (
                <figure key={slot.id} className="break-inside-avoid border p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/api/checklists/${encodeURIComponent(checklistId!)}/photos/${encodeURIComponent(slot.id)}`}
                    alt={slot.category}
                    className="h-40 w-full object-contain"
                  />
                  <figcaption className="mt-1.5">
                    <span className="block font-semibold">{slot.category}</span>
                    <span className="text-muted-foreground">
                      {[entry?.caption, entry?.takenAt].filter(Boolean).join(' · ') || '-'}
                    </span>
                  </figcaption>
                </figure>
              )
            })}
          </div>
        )}
      </section>

      <section className="break-inside-avoid mt-4 flex flex-col gap-2">
        <h2 className="text-sm font-bold">Pengesahan</h2>
        <p className="text-muted-foreground">Tanggal: {draft.signOff.signedDate || '-'}</p>
        <div className="grid grid-cols-2 gap-8 pt-2">
          <div className="flex flex-col items-center border p-3">
            <span className="font-semibold">Petugas Pengukur</span>
            <div className="h-16" />
            <span className="border-t px-6 pt-1">{draft.signOff.officerName || '( .......................... )'}</span>
          </div>
          <div className="flex flex-col items-center border p-3">
            <span className="font-semibold">Tim Toko</span>
            <div className="h-16" />
            <span className="border-t px-6 pt-1">{draft.signOff.storeTeamName || '( .......................... )'}</span>
          </div>
        </div>
      </section>
    </div>
  )
}
