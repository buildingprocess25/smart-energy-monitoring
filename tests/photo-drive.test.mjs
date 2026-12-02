import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { Readable } from 'node:stream'
import {
  DriveError,
  createDriveClient,
  driveErrorMessage,
  isSafeDriveRef,
  readDriveConfig,
} from '../lib/photo-drive.ts'

const TOKEN = 'x'.repeat(40)
const files = new Map()
const seen = []

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')
  seen.push({ method: req.method, path: url.pathname, token: req.headers['x-internal-token'] })
  const json = (status, body) => {
    res.writeHead(status, { 'content-type': 'application/json' })
    res.end(JSON.stringify(body))
  }
  if (req.headers['x-internal-token'] !== TOKEN) return json(401, { error: 'invalid_token', message: 'x' })
  if (url.pathname !== '/api/internal/photos') return json(404, { error: 'not_found' })

  if (req.method === 'POST') {
    const form = await new Request('http://x', { method: 'POST', headers: req.headers, body: Readable.toWeb(req), duplex: 'half' }).formData()
    const file = form.get('file')
    const store = form.get('storeCode')
    if (store === 'ZZZZ') return json(404, { error: 'store_not_found', message: 'x' })
    if (store === 'BOOM') return json(502, { error: 'drive_unreachable', message: 'x' })
    if (file.size > 100) return json(413, { error: 'too_large', message: 'x' })
    const ref = `ref${files.size}abcdefgh`
    files.set(ref, { bytes: Buffer.from(await file.arrayBuffer()), mime: file.type, category: form.get('category'), store })
    return json(200, { storage: 'drive', ref, sig: 'sig' + ref, name: form.get('fileName'), uploadedAt: 'now', folder: 'Energy/Checklist Pengukuran IoT/2026-12-02/X' })
  }
  const ref = url.searchParams.get('ref')
  const entry = files.get(ref)
  if (url.searchParams.get('sig') !== 'sig' + ref) return json(400, { error: 'bad_ref' })
  if (!entry) return json(404, { error: 'not_found' })
  if (req.method === 'GET') {
    res.writeHead(200, { 'content-type': entry.mime })
    return res.end(entry.bytes)
  }
  if (req.method === 'DELETE') {
    files.delete(ref)
    return json(200, { ok: true })
  }
  return json(405, {})
})
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const base = `http://127.0.0.1:${server.address().port}`
after(() => server.close())

const client = createDriveClient({ baseUrl: base, token: TOKEN })
const upload = (over = {}) => client.upload({ storeCode: 'KG13', category: 'Panel utama', fileName: 'a.jpg', bytes: new Uint8Array([0xff, 0xd8, 0xff, 1, 2]), mimeType: 'image/jpeg', ...over })

test('readDriveConfig stays off unless storage is set to drive with a valid url and long token', () => {
  const on = { CHECKLIST_PHOTO_STORAGE: 'drive', SPARTA_PHOTO_URL: 'https://energy.example.id/anything', SPARTA_PHOTO_INTERNAL_TOKEN: TOKEN }
  assert.deepEqual(readDriveConfig(on), { baseUrl: 'https://energy.example.id', token: TOKEN })
  assert.equal(readDriveConfig({ ...on, CHECKLIST_PHOTO_STORAGE: 'local' }), null)
  assert.equal(readDriveConfig({ ...on, CHECKLIST_PHOTO_STORAGE: undefined }), null)
  assert.equal(readDriveConfig({ ...on, SPARTA_PHOTO_INTERNAL_TOKEN: 'short' }), null)
  assert.equal(readDriveConfig({ ...on, SPARTA_PHOTO_URL: '' }), null)
  assert.equal(readDriveConfig({ ...on, SPARTA_PHOTO_URL: 'ftp://energy.example.id' }), null)
  assert.equal(readDriveConfig({ ...on, SPARTA_PHOTO_URL: 'https://user:pw@energy.example.id' }), null)
  assert.equal(readDriveConfig({ ...on, SPARTA_PHOTO_URL: 'not a url' }), null)
})

test('isSafeDriveRef accepts drive style ids and rejects anything that could change the request', () => {
  assert.equal(isSafeDriveRef('1AbC_dEf-123456', 'aGVsbG8tc2lnbmF0dXJl'), true)
  assert.equal(isSafeDriveRef('a b', 'c'), false)
  assert.equal(isSafeDriveRef('ref&x=1?', 'sigsigsig'), false)
  assert.equal(isSafeDriveRef('short', 'sigsigsig'), false)
  assert.equal(isSafeDriveRef(null, 'sigsigsig'), false)
})

test('upload sends the token, store code and category, and returns ref and sig', async () => {
  const result = await upload()
  assert.match(result.ref, /^ref\d+abcdefgh$/)
  assert.equal(result.sig, 'sig' + result.ref)
  assert.match(result.folder, /Checklist Pengukuran IoT/)
  const stored = files.get(result.ref)
  assert.equal(stored.store, 'KG13')
  assert.equal(stored.category, 'Panel utama')
  assert.equal(stored.mime, 'image/jpeg')
  assert.equal(seen.at(-1).token, TOKEN)
})

test('read streams the stored bytes with their type and returns null for a missing file', async () => {
  const { ref, sig } = await upload()
  const photo = await client.read(ref, sig)
  assert.deepEqual([...photo.bytes], [0xff, 0xd8, 0xff, 1, 2])
  assert.equal(photo.mimeType, 'image/jpeg')
  files.delete(ref)
  assert.equal(await client.read(ref, sig), null)
  assert.equal(await client.read('bad ref', 'x'), null)
})

test('remove deletes the file and treats an already missing file as removed', async () => {
  const { ref, sig } = await upload()
  await client.remove(ref, sig)
  assert.equal(files.has(ref), false)
  await client.remove(ref, sig)
})

test('errors map to readable messages without leaking the token', async () => {
  await assert.rejects(upload({ storeCode: 'ZZZZ' }), (e) => e instanceof DriveError && e.status === 404 && /ZZZZ/.test(e.message))
  await assert.rejects(upload({ storeCode: 'BOOM' }), (e) => e instanceof DriveError && e.status === 502 && /Google Drive belum bisa dijangkau/.test(e.message))
  await assert.rejects(upload({ bytes: new Uint8Array(500) }), (e) => e instanceof DriveError && e.status === 413 && /5 MB/.test(e.message))
  const wrong = createDriveClient({ baseUrl: base, token: 'y'.repeat(40) })
  await assert.rejects(
    wrong.upload({ storeCode: 'KG13', category: 'x', fileName: 'a.jpg', bytes: new Uint8Array([1]), mimeType: 'image/jpeg' }),
    (e) => e instanceof DriveError && e.status === 401 && !e.message.includes('yyyy') && /dikonfigurasi/.test(e.message)
  )
})

test('a redirect to a login page is reported as an unavailable endpoint and never followed', async () => {
  const redirecting = http.createServer((req, res) => {
    seen.push({ method: req.method, path: new URL(req.url, 'http://x').pathname })
    res.writeHead(307, { location: '/login' })
    res.end()
  })
  await new Promise((resolve) => redirecting.listen(0, '127.0.0.1', resolve))
  const before = seen.length
  const c = createDriveClient({ baseUrl: `http://127.0.0.1:${redirecting.address().port}`, token: TOKEN })
  await assert.rejects(
    c.upload({ storeCode: 'KG13', category: 'x', fileName: 'a.jpg', bytes: new Uint8Array([1]), mimeType: 'image/jpeg' }),
    (e) => e instanceof DriveError && e.status === 502 && e.code === 'endpoint_unavailable' && /belum tersedia/.test(e.message)
  )
  assert.equal(seen.length - before, 1)
  redirecting.close()
})

test('an unreachable server becomes a 502 DriveError', async () => {
  const dead = createDriveClient({ baseUrl: 'http://127.0.0.1:1', token: TOKEN })
  await assert.rejects(
    dead.upload({ storeCode: 'KG13', category: 'x', fileName: 'a.jpg', bytes: new Uint8Array([1]), mimeType: 'image/jpeg' }),
    (e) => e instanceof DriveError && e.status === 502
  )
})

test('driveErrorMessage covers the final error codes', () => {
  assert.match(driveErrorMessage(400, 'store_not_supported'), /DEMO/)
  assert.match(driveErrorMessage(400, 'invalid_file'), /JPEG, PNG, atau WebP/)
  assert.match(driveErrorMessage(503, 'not_configured'), /dikonfigurasi/)
  assert.match(driveErrorMessage(502, 'drive_unreachable'), /Google Drive/)
})
