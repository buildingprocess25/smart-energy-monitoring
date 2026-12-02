// Filtering, status and bulk-command rules for the /perangkat device list. Type-only imports, so `node --test` can load it.
import type { ManagedDevice } from './types.ts'

export type DeviceKind = ManagedDevice['kind']
export type KindFilter = 'all' | DeviceKind
export const DEVICE_KINDS: readonly DeviceKind[] = ['CT', 'Plug', 'Meter energi']

export type DeviceStatusKey = 'stalled' | 'recording' | 'finalizing' | 'online' | 'offline'

export function deviceStatus(d: ManagedDevice): { key: DeviceStatusKey; label: string } {
  if (d.capture?.active && d.capture.stalled) return { key: 'stalled', label: 'Rekaman macet' }
  if (d.capture?.active) return { key: 'recording', label: 'Merekam' }
  if (d.capture?.finalizing) return { key: 'finalizing', label: 'Menutup rekaman' }
  if (d.online) return { key: 'online', label: 'Online' }
  return { key: 'offline', label: 'Offline' }
}

export function filterDevices(
  devices: ManagedDevice[],
  filter: { kind: KindFilter; query: string },
): ManagedDevice[] {
  const q = filter.query.trim().toLowerCase()
  return devices.filter((d) => {
    if (filter.kind !== 'all' && d.kind !== filter.kind) return false
    if (!q) return true
    return [d.id, d.name, d.location?.storeCode].some((v) => v?.toLowerCase().includes(q))
  })
}

export function countByKind(devices: ManagedDevice[]): Record<KindFilter, number> {
  const counts: Record<KindFilter, number> = { all: devices.length, CT: 0, Plug: 0, 'Meter energi': 0 }
  for (const d of devices) counts[d.kind] += 1
  return counts
}

export function summarizeDevices(devices: ManagedDevice[]): {
  total: number
  online: number
  recording: number
  stalled: number
  unknownCapture: number
} {
  const s = { total: devices.length, online: 0, recording: 0, stalled: 0, unknownCapture: 0 }
  for (const d of devices) {
    if (d.online) s.online += 1
    if (d.capture === null) s.unknownCapture += 1
    if (d.capture?.active) {
      s.recording += 1
      if (d.capture.stalled) s.stalled += 1
    }
  }
  return s
}

export type BulkAction = 'start' | 'stop'
export interface BulkSkip {
  id: string
  reason: string
}

export function bulkEligibility(
  devices: ManagedDevice[],
  action: BulkAction,
): { eligible: ManagedDevice[]; skipped: BulkSkip[] } {
  const eligible: ManagedDevice[] = []
  const skipped: BulkSkip[] = []
  for (const d of devices) {
    const reason = skipReason(d, action)
    if (reason) skipped.push({ id: d.id, reason })
    else eligible.push(d)
  }
  return { eligible, skipped }
}

function skipReason(d: ManagedDevice, action: BulkAction): string | null {
  const c = d.capture
  if (c === null) return 'Status rekaman tidak terbaca'
  if (action === 'stop') return c.active ? null : 'Tidak sedang merekam'
  if (c.active) return 'Sudah merekam'
  if (c.finalizing) return 'Masih menutup rekaman'
  if (!d.sensors.some((s) => s.enabled === true)) return 'Tidak ada sensor aktif'
  return null
}

export interface BulkOutcome {
  id: string
  status: 'ok' | 'failed' | 'unknown'
  message: string | null
}
export type BulkSend = (deviceId: string) => Promise<{ status: number; error?: string; warning?: string }>

const UNKNOWN_MESSAGE = 'Hasil tidak diketahui. Cek status perangkat sebelum mencoba lagi.'

// Sequential on purpose: one command at a time, and a failure never stops the rest.
export async function runBulk(
  ids: string[],
  send: BulkSend,
  onProgress?: (outcome: BulkOutcome, index: number) => void,
): Promise<BulkOutcome[]> {
  const outcomes: BulkOutcome[] = []
  for (const id of [...new Set(ids)]) {
    let outcome: BulkOutcome
    try {
      const res = await send(id)
      if (res.status === 200) outcome = { id, status: 'ok', message: res.warning ?? null }
      else if (res.status === 504) outcome = { id, status: 'unknown', message: res.error ?? UNKNOWN_MESSAGE }
      else outcome = { id, status: 'failed', message: res.error ?? 'Perintah gagal dijalankan.' }
    } catch {
      outcome = { id, status: 'unknown', message: UNKNOWN_MESSAGE }
    }
    outcomes.push(outcome)
    onProgress?.(outcome, outcomes.length - 1)
  }
  return outcomes
}
