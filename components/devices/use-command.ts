'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

async function send(path: string, body: object): Promise<string | null> {
  let res: Response
  try {
    res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    throw new Error('Portal tidak menjawab. Muat ulang dan cek status sebelum mencoba lagi.')
  }
  const data = (await res.json().catch(() => null)) as { error?: string; warning?: string } | null
  if (res.ok) return data?.warning ?? null
  throw new Error(data?.error ?? 'Perintah gagal dijalankan.')
}

// Commands are sent once; the page is re-read afterwards, also on failure, because the outcome may be unknown.
export function useCommand() {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [warning, setWarning] = useState<string | null>(null)

  // ok is false when the command failed; warning is the server's note on a command that did run.
  async function runDetailed(path: string, body: object): Promise<{ ok: boolean; warning: string | null }> {
    if (pending) return { ok: false, warning: null }
    setPending(true)
    setError(null)
    setWarning(null)
    try {
      const note = await send(path, body)
      setWarning(note)
      return { ok: true, warning: note }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Perintah gagal dijalankan.')
      return { ok: false, warning: null }
    } finally {
      setPending(false)
      router.refresh()
    }
  }

  const run = async (path: string, body: object) => (await runDetailed(path, body)).ok

  return { run, runDetailed, pending, error, warning, clearError: () => setError(null) }
}
