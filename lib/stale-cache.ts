// Stale-while-revalidate: once loaded, an expired entry is served at once and refreshed in the background.
// No imports, so `node --test` can load this file directly.

export interface StaleCacheOptions {
  ttlMs: number
  maxKeys?: number
  now?: () => number
  // A failed background refresh keeps the old value; this only reports the error.
  onError?: (error: unknown) => void
  // After a failed load, wait this long before loading again, so a slow database
  // is not hit by a new query on every request. A cold failure is rethrown meanwhile.
  retryAfterMs?: number
}

type Entry<T> = {
  value?: T
  at: number
  hasValue: boolean
  inflight?: Promise<T>
  retryAt?: number
  error?: unknown
}

export function createStaleCache<T>(options: StaleCacheOptions) {
  const entries = new Map<string, Entry<T>>()
  const now = options.now ?? Date.now
  const maxKeys = options.maxKeys ?? 100
  const retryAfterMs = options.retryAfterMs ?? 0

  function remember(key: string, entry: Entry<T>) {
    entries.delete(key)
    entries.set(key, entry)
    while (entries.size > maxKeys) {
      entries.delete(entries.keys().next().value as string)
    }
  }

  return function get(key: string, load: () => Promise<T>): Promise<T> {
    const entry = entries.get(key)

    if (entry?.hasValue) {
      const stale = now() - entry.at >= options.ttlMs
      if (stale && !entry.inflight && now() >= (entry.retryAt ?? 0)) {
        const refresh = load()
        entry.inflight = refresh
        refresh.then(
          (value) => remember(key, { value, at: now(), hasValue: true }),
          (error) => {
            entry.inflight = undefined
            entry.retryAt = now() + retryAfterMs
            options.onError?.(error)
          }
        )
      }
      return Promise.resolve(entry.value as T)
    }

    if (entry?.inflight) return entry.inflight
    if (entry && now() < (entry.retryAt ?? 0)) return Promise.reject(entry.error)

    const first = load()
    remember(key, { at: 0, hasValue: false, inflight: first })
    first.then(
      (value) => remember(key, { value, at: now(), hasValue: true }),
      (error) => {
        if (retryAfterMs > 0) {
          remember(key, { at: 0, hasValue: false, retryAt: now() + retryAfterMs, error })
        } else {
          entries.delete(key)
        }
      }
    )
    return first
  }
}
