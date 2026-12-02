// Client for the sparta-energy internal photo endpoint (Google Drive, folder per store).
// Contract: sparta-energy docs/integration/internal-photo-api.md (final). Path, fields and error codes live only in this file.
// No Next.js imports so `node --test` can load it directly.

export const DRIVE_PHOTO_PATH = '/api/internal/photos'
export const MIN_TOKEN_LENGTH = 32

export interface DriveConfig {
  baseUrl: string
  token: string
}

export interface DriveUploadInput {
  storeCode: string
  category: string
  fileName: string
  bytes: Uint8Array
  mimeType: string
}

export interface DriveUploadResult {
  ref: string
  sig: string
  folder: string
}

export class DriveError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, code: string, message: string) {
    super(message)
    this.name = 'DriveError'
    this.status = status
    this.code = code
  }
}

type Env = Record<string, string | undefined>

// Off unless explicitly switched on, so a half-filled environment never changes where photos go.
// Reading existing Drive photos does not need the switch, only the address and token.
export function readDriveConfig(env: Env, requireSwitch = true): DriveConfig | null {
  if (requireSwitch && env.CHECKLIST_PHOTO_STORAGE?.trim() !== 'drive') return null
  const rawUrl = env.SPARTA_PHOTO_URL?.trim()
  const token = env.SPARTA_PHOTO_INTERNAL_TOKEN?.trim()
  if (!rawUrl || !token || token.length < MIN_TOKEN_LENGTH) return null
  try {
    const url = new URL(rawUrl)
    if ((url.protocol !== 'https:' && url.protocol !== 'http:') || url.username || url.password) return null
    return { baseUrl: url.origin, token }
  } catch {
    return null
  }
}

const REF_PATTERN = /^[A-Za-z0-9_\-.=+/]{8,300}$/

export function isSafeDriveRef(ref: unknown, sig: unknown): boolean {
  return typeof ref === 'string' && typeof sig === 'string' && REF_PATTERN.test(ref) && REF_PATTERN.test(sig)
}

export function driveErrorMessage(status: number, code: string, storeCode = ''): string {
  if (code === 'endpoint_unavailable') return 'Layanan foto di Energy belum tersedia. Hubungi admin.'
  if (status === 401 || status === 503 || code === 'invalid_token' || code === 'not_configured') {
    return 'Penyimpanan foto di Google Drive belum dikonfigurasi dengan benar. Hubungi admin.'
  }
  if (status === 413 || code === 'too_large') return 'Ukuran foto harus kurang dari 5 MB.'
  if (code === 'store_not_supported') return 'Toko DEMO tidak bisa menyimpan foto ke Google Drive.'
  if (code === 'invalid_file') return 'Format foto harus JPEG, PNG, atau WebP.'
  if (code === 'store_not_found') {
    return `Kode toko ${storeCode || 'ini'} tidak dikenal di SPARTA. Pilih toko dari daftar di tab Peralatan.`
  }
  return 'Google Drive belum bisa dijangkau. Coba lagi sebentar lagi.'
}

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>

async function errorFrom(res: Response, storeCode: string): Promise<DriveError> {
  const body = (await res.json().catch(() => null)) as { error?: unknown } | null
  const code = typeof body?.error === 'string' ? body.error : 'unknown'
  return new DriveError(res.status, code, driveErrorMessage(res.status, code, storeCode))
}

function unreachable(): DriveError {
  return new DriveError(502, 'drive_unreachable', driveErrorMessage(502, 'drive_unreachable'))
}

export function createDriveClient(config: DriveConfig, fetchImpl: FetchLike = fetch) {
  const headers = { 'x-internal-token': config.token }
  const refUrl = (ref: string, sig: string) =>
    `${config.baseUrl}${DRIVE_PHOTO_PATH}?ref=${encodeURIComponent(ref)}&sig=${encodeURIComponent(sig)}`

  async function send(url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
    try {
      // A redirect (for example to a login page) means the endpoint is not served; never follow it with the photo.
      const res = await fetchImpl(url, { ...init, headers, redirect: 'manual', signal: AbortSignal.timeout(timeoutMs) })
      if (res.status >= 300 && res.status < 400) {
        throw new DriveError(502, 'endpoint_unavailable', driveErrorMessage(502, 'endpoint_unavailable'))
      }
      return res
    } catch (error) {
      if (error instanceof DriveError) throw error
      throw unreachable()
    }
  }

  return {
    async upload(input: DriveUploadInput): Promise<DriveUploadResult> {
      const form = new FormData()
      form.append('storeCode', input.storeCode)
      form.append('category', input.category)
      form.append('fileName', input.fileName)
      form.append('file', new Blob([input.bytes as BlobPart], { type: input.mimeType }), input.fileName)
      const res = await send(`${config.baseUrl}${DRIVE_PHOTO_PATH}`, { method: 'POST', body: form }, 30_000)
      if (!res.ok) throw await errorFrom(res, input.storeCode)
      const body = (await res.json().catch(() => null)) as Partial<DriveUploadResult> | null
      if (!body || !isSafeDriveRef(body.ref, body.sig)) throw unreachable()
      return { ref: body.ref as string, sig: body.sig as string, folder: typeof body.folder === 'string' ? body.folder : '' }
    },

    // Null when the file is gone from Drive; any other failure throws.
    async read(ref: string, sig: string): Promise<{ bytes: Uint8Array; mimeType: string } | null> {
      if (!isSafeDriveRef(ref, sig)) return null
      const res = await send(refUrl(ref, sig), { method: 'GET' }, 20_000)
      if (res.status === 404) return null
      if (!res.ok) throw await errorFrom(res, '')
      const mimeType = res.headers.get('content-type')?.split(';')[0]?.trim() || 'application/octet-stream'
      return { bytes: new Uint8Array(await res.arrayBuffer()), mimeType }
    },

    // A file that is already gone counts as removed.
    async remove(ref: string, sig: string): Promise<void> {
      if (!isSafeDriveRef(ref, sig)) return
      const res = await send(refUrl(ref, sig), { method: 'DELETE' }, 20_000)
      if (res.status === 404 || res.ok) return
      throw await errorFrom(res, '')
    },
  }
}

export type DriveClient = ReturnType<typeof createDriveClient>
