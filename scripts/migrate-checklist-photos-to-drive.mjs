// One-off: moves checklist photos from the portal volume to Google Drive through sparta-energy.
// Dry run by default. Local files are kept; only checklists.json gains the Drive references.
//
//   node scripts/migrate-checklist-photos-to-drive.mjs           # list what would move
//   node scripts/migrate-checklist-photos-to-drive.mjs --apply   # upload and update checklists.json
//
// Needs REPORT_DATA_DIR, SPARTA_PHOTO_URL and SPARTA_PHOTO_INTERNAL_TOKEN. Stop the portal or run it while
// nobody edits checklists: it rewrites checklists.json after saving a timestamped backup next to it.

import { copyFile, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createDriveClient, readDriveConfig } from '../lib/photo-drive.ts'
import { driveCategoryFor, normalizeStoredRecord } from '../lib/checklist-equipment.ts'

const apply = process.argv.includes('--apply')
const dir = process.env.REPORT_DATA_DIR?.trim()
if (!dir) {
  console.error('REPORT_DATA_DIR belum diisi.')
  process.exit(2)
}
const config = readDriveConfig(process.env, false)
if (apply && !config) {
  console.error('SPARTA_PHOTO_URL dan SPARTA_PHOTO_INTERNAL_TOKEN (minimal 32 karakter) wajib diisi untuk --apply.')
  process.exit(2)
}

const listFile = path.join(dir, 'checklists.json')
const raw = JSON.parse(await readFile(listFile, 'utf8'))
const records = raw.map(normalizeStoredRecord).filter(Boolean)

function photoHolders(record) {
  const items = record.equipment.flatMap((e) =>
    [e.install, e.removal].flatMap((f) =>
      f ? [...f.equipmentChecks, ...f.iotChecks].map((c) => ({ slot: `${e.id}.${f.kind}.${c.id}`, photo: c.photo })) : []
    )
  )
  const attachments = record.attachments.map((a) => ({ slot: a.id, photo: a }))
  return [...attachments, ...items].filter(({ photo }) => photo.fileName && !photo.ref)
}

const client = config ? createDriveClient(config) : null
const summary = { checklists: records.length, toMove: 0, moved: 0, skippedNoStore: 0, missingFile: 0, failed: 0 }

for (const record of records) {
  const holders = photoHolders(record)
  if (holders.length === 0) continue
  if (!record.info.storeCode.trim()) {
    summary.skippedNoStore += holders.length
    console.log(`lewati ${record.id}: tidak ada kode toko (${holders.length} foto)`)
    continue
  }
  summary.toMove += holders.length
  if (!apply) {
    console.log(`akan dipindah ${record.id}: ${holders.length} foto`)
    continue
  }
  for (const { slot, photo } of holders) {
    let bytes
    try {
      bytes = await readFile(path.join(dir, 'checklist-photos', record.id, photo.fileName))
    } catch {
      summary.missingFile++
      console.log(`file hilang ${record.id} ${slot}`)
      continue
    }
    try {
      const uploaded = await client.upload({
        storeCode: record.info.storeCode.trim(),
        category: driveCategoryFor(record, slot),
        fileName: photo.fileName,
        bytes: new Uint8Array(bytes),
        mimeType: photo.mimeType || 'image/jpeg',
      })
      photo.ref = uploaded.ref
      photo.sig = uploaded.sig
      summary.moved++
    } catch (error) {
      summary.failed++
      console.log(`gagal ${record.id} ${slot}: ${error.code ?? 'error'}`)
    }
  }
}

if (apply && summary.moved > 0) {
  const backup = `${listFile}.bak-${new Date().toISOString().replace(/[:.]/g, '-')}`
  await copyFile(listFile, backup)
  const temporary = `${listFile}.migrate.tmp`
  await writeFile(temporary, JSON.stringify(records), { mode: 0o600 })
  await rename(temporary, listFile)
  console.log(`checklists.json diperbarui, cadangan: ${path.basename(backup)}`)
}

console.log(apply ? 'Hasil:' : 'Dry run (tambahkan --apply untuk memindahkan):', JSON.stringify(summary))
process.exit(summary.failed > 0 || summary.missingFile > 0 ? 1 : 0)
