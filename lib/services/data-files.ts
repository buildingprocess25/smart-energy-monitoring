import 'server-only'
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'

export class StoreError extends Error {}

export const isStoreConfigured = () => Boolean(process.env.REPORT_DATA_DIR?.trim())

export function file(...parts: string[]): string {
  const dir = process.env.REPORT_DATA_DIR?.trim()
  if (!dir) throw new StoreError('REPORT_DATA_DIR belum diisi di server.')
  return path.join(/* turbopackIgnore: true */ dir, ...parts)
}

export async function readJson<T>(name: string, empty: T): Promise<T> {
  try {
    return JSON.parse(await readFile(file(name), 'utf8')) as T
  } catch (error) {
    // A damaged file must not be replaced by an empty one.
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return empty
    throw error
  }
}

export async function writeJson(name: string, value: unknown): Promise<void> {
  await mkdir(file(), { recursive: true })
  const temporary = file(`${name}.${randomUUID()}.tmp`)
  await writeFile(temporary, JSON.stringify(value), { mode: 0o600 })
  await rename(temporary, file(name))
}

// Routes and instrumentation.ts are bundled apart, so the queue is global.
declare global {
  var _reportStoreQueue: Promise<unknown> | undefined
}

export function queued<T>(run: () => Promise<T>): Promise<T> {
  const next = (globalThis._reportStoreQueue ?? Promise.resolve()).catch(() => {}).then(run)
  globalThis._reportStoreQueue = next.catch(() => {})
  return next
}
