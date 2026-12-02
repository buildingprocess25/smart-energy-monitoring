'use client'

import { useRef, useState } from 'react'
import { Camera, Trash2, Upload } from 'lucide-react'
import type { ItemPhoto } from '@/lib/checklist-equipment'
import { CameraDialog } from '@/components/checklist/camera-dialog'
import { compressPhoto, nowJakartaStamp } from '@/components/checklist/photos-tab'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'

export function ItemPhotoControl({
  label,
  slot,
  photo,
  checklistId,
  readOnly,
  ensureSaved,
  onChange,
}: {
  label: string
  slot: string
  photo: ItemPhoto
  checklistId: string | null
  readOnly: boolean
  ensureSaved: () => Promise<string | null>
  onChange: (patch: Partial<ItemPhoto>) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const [cameraOpen, setCameraOpen] = useState(false)
  const [version, setVersion] = useState(0)

  const base = (id: string) => `/api/checklists/${encodeURIComponent(id)}/photos/${encodeURIComponent(slot)}`
  const src = checklistId && photo.fileName ? `${base(checklistId)}?v=${version}` : null

  async function upload(file: File | undefined) {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      const id = await ensureSaved()
      if (!id) {
        setError('Isi nama lokasi dan simpan dulu sebelum mengunggah foto.')
        return
      }
      const compressed = await compressPhoto(file)
      const form = new FormData()
      form.append('file', compressed, file.name || `${slot}.jpg`)
      form.append('caption', photo.caption)
      form.append('takenAt', photo.takenAt || `${nowJakartaStamp()} WIB`)
      const res = await fetch(base(id), { method: 'POST', body: form })
      const data = (await res.json().catch(() => null)) as { photo?: ItemPhoto; error?: string } | null
      if (!res.ok || !data?.photo) throw new Error(data?.error ?? 'Foto gagal diunggah.')
      onChange(data.photo)
      setVersion(Date.now())
    } catch (err) {
      setError(err instanceof TypeError ? 'Server tidak bisa dihubungi.' : (err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  async function remove() {
    if (!checklistId) return
    setBusy(true)
    setError('')
    try {
      const res = await fetch(base(checklistId), { method: 'DELETE' })
      const data = (await res.json().catch(() => null)) as { error?: string } | null
      if (!res.ok) throw new Error(data?.error ?? 'Foto gagal dihapus.')
      onChange({ fileName: null, mimeType: null, ref: null, sig: null })
    } catch (err) {
      setError(err instanceof TypeError ? 'Server tidak bisa dihubungi.' : (err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1.5">
        {src && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Lihat foto ${label}`}
            className="size-11 shrink-0 overflow-hidden rounded-md border bg-muted focus-visible:outline-2 focus-visible:outline-ring sm:size-9"
          >
            {/* Private session-authenticated endpoint cannot go through next/image optimizer. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="size-full object-cover" />
          </button>
        )}
        {!readOnly && (
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={busy}
              aria-label={`Ambil foto dengan kamera ${label}`}
              onClick={() => setCameraOpen(true)}
              className="min-h-11 sm:min-h-8"
            >
              <Camera data-icon="inline-start" aria-hidden="true" />
              {busy ? 'Mengunggah' : 'Kamera'}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={busy}
              aria-label={`${src ? 'Ganti' : 'Unggah'} file foto ${label}`}
              onClick={() => inputRef.current?.click()}
              className="min-h-11 sm:min-h-8"
            >
              <Upload data-icon="inline-start" aria-hidden="true" />
              {src ? 'Ganti' : 'File'}
            </Button>
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              tabIndex={-1}
              onChange={(e) => {
                const chosen = e.target.files?.[0]
                e.target.value = ''
                void upload(chosen)
              }}
            />
            {src && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={busy}
                aria-label={`Hapus foto ${label}`}
                onClick={remove}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 aria-hidden="true" />
              </Button>
            )}
          </>
        )}
      </div>
      {error && (
        <p role="alert" className="max-w-56 text-xs text-destructive">
          {error}
        </p>
      )}
      {cameraOpen && (
        <CameraDialog title={label} onClose={() => setCameraOpen(false)} onCapture={(file) => void upload(file)} />
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>{label}</DialogTitle>
            <DialogDescription>{photo.takenAt || 'Foto dokumentasi item pemeriksaan.'}</DialogDescription>
          </DialogHeader>
          {src && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={label} className="max-h-[70dvh] w-full rounded-lg object-contain" />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
