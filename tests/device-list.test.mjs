import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  DEVICE_KINDS,
  deviceStatus,
  filterDevices,
  countByKind,
  summarizeDevices,
  bulkEligibility,
  runBulk,
} from '../lib/device-list.ts'

const cap = (over = {}) => ({
  active: false, finalizing: false, sessionId: null, sessionName: null,
  interval: null, count: 0, startedAt: null, ...over,
})
const dev = (over = {}) => ({
  id: 'CT-AA', name: 'Panel Utama', kind: 'CT', online: true, lastSeen: null, deviceClock: null,
  storeId: null, position: { latitude: null, longitude: null },
  sensors: [{ phase: 'R', name: 'Fase R', enabled: true, color: '#f00' }],
  capture: cap(), ...over,
})

test('deviceStatus follows the priority order', () => {
  assert.equal(deviceStatus(dev({ capture: cap({ active: true, stalled: true, finalizing: true }) })).key, 'stalled')
  assert.equal(deviceStatus(dev({ capture: cap({ active: true, finalizing: true }) })).key, 'recording')
  assert.equal(deviceStatus(dev({ capture: cap({ finalizing: true }) })).label, 'Menutup rekaman')
  assert.equal(deviceStatus(dev()).label, 'Online')
  assert.equal(deviceStatus(dev({ online: false, capture: null })).key, 'offline')
  assert.equal(deviceStatus(dev({ capture: cap({ active: true, stalled: true }) })).label, 'Rekaman macet')
  assert.equal(deviceStatus(dev({ capture: cap({ active: true }) })).label, 'Merekam')
})

test('filterDevices by kind and query', () => {
  const list = [
    dev({ id: 'CT-1', name: 'Chiller', kind: 'CT', location: { storeCode: 'ABCD', phase: 'R' } }),
    dev({ id: 'Plug-2', name: 'Kulkas', kind: 'Plug' }),
    dev({ id: 'EM-3', name: 'Meter', kind: 'Meter energi' }),
  ]
  assert.equal(filterDevices(list, { kind: 'all', query: '' }).length, 3)
  assert.deepEqual(filterDevices(list, { kind: 'Plug', query: '' }).map((d) => d.id), ['Plug-2'])
  assert.deepEqual(filterDevices(list, { kind: 'all', query: '  abcd ' }).map((d) => d.id), ['CT-1'])
  assert.deepEqual(filterDevices(list, { kind: 'all', query: 'KULK' }).map((d) => d.id), ['Plug-2'])
  assert.deepEqual(filterDevices(list, { kind: 'all', query: 'em-3' }).map((d) => d.id), ['EM-3'])
  assert.deepEqual(filterDevices(list, { kind: 'CT', query: 'kulkas' }), [])
  assert.deepEqual(filterDevices(list, { kind: 'all', query: 'CT-1' }).map((d) => d.id), ['CT-1'])
})

test('countByKind includes zero kinds', () => {
  assert.deepEqual(countByKind([]), { all: 0, CT: 0, Plug: 0, 'Meter energi': 0 })
  const c = countByKind([dev(), dev({ id: 'x' }), dev({ kind: 'Plug' })])
  assert.equal(c.all, 3)
  assert.equal(c.CT, 2)
  assert.equal(c.Plug, 1)
  assert.equal(c['Meter energi'], 0)
  for (const k of DEVICE_KINDS) assert.ok(k in c)
})

test('summarizeDevices counts', () => {
  const s = summarizeDevices([
    dev({ capture: cap({ active: true }) }),
    dev({ capture: cap({ active: true, stalled: true }) }),
    dev({ online: false, capture: null }),
    dev({ online: false }),
  ])
  assert.deepEqual(s, { total: 4, online: 2, recording: 2, stalled: 1, unknownCapture: 1 })
})

test('bulkEligibility start reasons and order', () => {
  const noSensor = dev({ id: 'n', sensors: [{ phase: 'R', name: 'x', enabled: false, color: '' }] })
  const r = bulkEligibility(
    [
      dev({ id: 'a' }),
      dev({ id: 'null', capture: null }),
      dev({ id: 'act', capture: cap({ active: true, finalizing: true }) }),
      dev({ id: 'fin', capture: cap({ finalizing: true }) }),
      noSensor,
      dev({ id: 'b' }),
    ],
    'start',
  )
  assert.deepEqual(r.eligible.map((d) => d.id), ['a', 'b'])
  assert.deepEqual(r.skipped, [
    { id: 'null', reason: 'Status rekaman tidak terbaca' },
    { id: 'act', reason: 'Sudah merekam' },
    { id: 'fin', reason: 'Masih menutup rekaman' },
    { id: 'n', reason: 'Tidak ada sensor aktif' },
  ])
})

test('bulkEligibility stop reasons', () => {
  const r = bulkEligibility(
    [
      dev({ id: 'run', capture: cap({ active: true }) }),
      dev({ id: 'null', capture: null }),
      dev({ id: 'idle' }),
    ],
    'stop',
  )
  assert.deepEqual(r.eligible.map((d) => d.id), ['run'])
  assert.deepEqual(r.skipped, [
    { id: 'null', reason: 'Status rekaman tidak terbaca' },
    { id: 'idle', reason: 'Tidak sedang merekam' },
  ])
})

test('runBulk is sequential and dedupes', async () => {
  const log = []
  const send = async (id) => {
    log.push(`start ${id}`)
    await new Promise((r) => setTimeout(r, 10))
    log.push(`end ${id}`)
    return { status: 200 }
  }
  const out = await runBulk(['a', 'b', 'a', 'c'], send)
  assert.deepEqual(log, ['start a', 'end a', 'start b', 'end b', 'start c', 'end c'])
  assert.deepEqual(out.map((o) => o.id), ['a', 'b', 'c'])
})

test('runBulk maps statuses and continues after failures', async () => {
  const replies = {
    ok: { status: 200, warning: 'hati-hati' },
    ok2: { status: 200 },
    timeout: { status: 504 },
    timeout2: { status: 504, error: 'lambat' },
    busy: { status: 409, error: 'Sedang merekam' },
    bad: { status: 500 },
  }
  const send = async (id) => {
    if (id === 'boom') throw new Error('network')
    return replies[id]
  }
  const progress = []
  const out = await runBulk(
    ['ok', 'ok2', 'timeout', 'timeout2', 'boom', 'busy', 'bad'],
    send,
    (o, i) => progress.push([o.id, i]),
  )
  const unknownMsg = 'Hasil tidak diketahui. Cek status perangkat sebelum mencoba lagi.'
  assert.deepEqual(out, [
    { id: 'ok', status: 'ok', message: 'hati-hati' },
    { id: 'ok2', status: 'ok', message: null },
    { id: 'timeout', status: 'unknown', message: unknownMsg },
    { id: 'timeout2', status: 'unknown', message: 'lambat' },
    { id: 'boom', status: 'unknown', message: unknownMsg },
    { id: 'busy', status: 'failed', message: 'Sedang merekam' },
    { id: 'bad', status: 'failed', message: 'Perintah gagal dijalankan.' },
  ])
  assert.deepEqual(progress.map((p) => p[1]), [0, 1, 2, 3, 4, 5, 6])
  assert.deepEqual(progress.map((p) => p[0]), out.map((o) => o.id))
})
