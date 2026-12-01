'use client'

import { useState } from 'react'
import { Camera, CheckCircle2, Expand, Trash2, Upload } from 'lucide-react'
import { PHOTO_SLOTS, type PhotoEntry } from '@/lib/checklist'
import { Field } from '@/components/form-controls'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

const MAX_DIMENSION = 1600

async function compressPhoto(file: File): Promise<Blob> {
  if (!file.type.startsWith('image/') || file.size < 450_000) return file
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height))
    const width = Math.max(1, Math.round(bitmap.width * scale))
    const height = Math.max(1, Math.round(bitmap.height * scale))
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return file
    ctx.drawImage(bitmap, 0, 0, width, height)
    bitmap.close()
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82))
    return blob && blob.size < file.size ? blob : file
  } catch {
    return file
  }
}

function nowJakartaStamp(): string {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())
}

export function PhotosTab({
  checklistId,
  photos,
  readOnly,
  ensureSavedId,
  onPhotosChange,
}: {
  checklistId: string | null
  photos: PhotoEntry[]
  readOnly: boolean
  ensureSavedId: () => Promise<string | null>
  onPhotosChange: (next: PhotoEntry[]) => void
}) {
  const [busySlot, setBusySlot] = useState<string | null>(null)
  const [slotErrors, setSlotErrors] = useState<Record<string, string>>({})
  const [cacheBust, setCacheBust] = useState<Record<string, number>>({})
  const [preview, setPreview] = useState<{ src: string; title: string } | null>(null)

  const bySlot = new Map(photos.map((p) => [p.slotId, p]))
  const requiredTotal = PHOTO_SLOTS.filter((s) => s.required).length
  const requiredAttached = PHOTO_SLOTS.filter((s) => {
    if (!s.required) return false
    const entry = bySlot.get(s.id)
    return Boolean(entry?.fileName || entry?.attached)
  }).length

  function updateEntry(slotId: string, patch: Partial<PhotoEntry>) {
    onPhotosChange(photos.map((p) => (p.slotId === slotId ? { ...p, ...patch } : p)))
  }

  async function handleFileSelect(slotId: string, file: File | undefined) {
    if (!file) return
    setBusySlot(slotId)
    setSlotErrors((prev) => ({ ...prev, [slotId]: '' }))
    try {
      const activeId = checklistId ?? (await ensureSavedId())
      if (!activeId) {
        setSlotErrors((prev) => ({
          ...prev,
          [slotId]: 'Isi Nama lokasi di tab Form Checklist dulu sebelum mengunggah foto.',
        }))
        return
      }
      const compressed = await compressPhoto(file)
      const current = bySlot.get(slotId)
      const takenAt = current?.takenAt || `${nowJakartaStamp()} WIB`
      const formData = new FormData()
      formData.append('file', compressed, file.name || `${slotId}.jpg`)
      formData.append('caption', current?.caption ?? '')
      formData.append('takenAt', takenAt)

      const res = await fetch(`/api/checklists/${encodeURIComponent(activeId)}/photos/${encodeURIComponent(slotId)}`, {
        method: 'POST',
        body: formData,
      })
      const data = (await res.json().catch(() => null)) as { photo?: PhotoEntry; error?: string } | null
      if (!res.ok || !data?.photo) throw new Error(data?.error ?? 'Foto gagal diunggah.')
      updateEntry(slotId, data.photo)
      setCacheBust((prev) => ({ ...prev, [slotId]: Date.now() }))
    } catch (err) {
      setSlotErrors((prev) => ({
        ...prev,
        [slotId]: err instanceof TypeError ? 'Server tidak bisa dihubungi.' : (err as Error).message,
      }))
    } finally {
      setBusySlot(null)
    }
  }

  async function handleDeletePhoto(slotId: string) {
    if (!checklistId) return
    setBusySlot(slotId)
    setSlotErrors((prev) => ({ ...prev, [slotId]: '' }))
    try {
      const res = await fetch(
        `/api/checklists/${encodeURIComponent(checklistId)}/photos/${encodeURIComponent(slotId)}`,
        { method: 'DELETE' }
      )
      const data = (await res.json().catch(() => null)) as { error?: string } | null
      if (!res.ok) throw new Error(data?.error ?? 'Foto gagal dihapus.')
      updateEntry(slotId, { fileName: null, mimeType: null, attached: false })
    } catch (err) {
      setSlotErrors((prev) => ({
        ...prev,
        [slotId]: err instanceof TypeError ? 'Server tidak bisa dihubungi.' : (err as Error).message,
      }))
    } finally {
      setBusySlot(null)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card p-4 ring-1 ring-foreground/10">
        <div>
          <h2 className="text-base font-semibold text-foreground">Lampiran Foto Dokumentasi</h2>
          <p className="text-xs text-muted-foreground">
            9 foto bertanda Wajib harus terlampir. Foto otomatis dikompresi ringan sebelum disimpan ke server.
          </p>
        </div>
        <Badge
          variant="outline"
          className={
            requiredAttached === requiredTotal
              ? 'gap-1.5 border-primary/40 text-primary tabular-nums'
              : 'gap-1.5 tabular-nums'
          }
        >
          {requiredAttached === requiredTotal ? (
            <CheckCircle2 className="size-3.5" aria-hidden="true" />
          ) : (
            <Camera className="size-3.5" aria-hidden="true" />
          )}
          Foto wajib terlampir: {requiredAttached} dari {requiredTotal}
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {PHOTO_SLOTS.map((slot, idx) => {
          const entry = bySlot.get(slot.id) ?? {
            slotId: slot.id,
            fileName: null,
            mimeType: null,
            caption: '',
            takenAt: '',
            attached: false,
          }
          const src =
            checklistId && entry.fileName
              ? `/api/checklists/${encodeURIComponent(checklistId)}/photos/${encodeURIComponent(slot.id)}?v=${cacheBust[slot.id] ?? 0}`
              : null
          const isBusy = busySlot === slot.id
          const err = slotErrors[slot.id]

          return (
            <Card key={slot.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-sm leading-snug">
                    {idx + 1}. {slot.category}
                  </CardTitle>
                  <Badge variant={slot.required ? 'secondary' : 'outline'} className="shrink-0">
                    {slot.required ? 'Wajib' : 'Opsional'}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col gap-3">
                {src ? (
                  <div className="relative overflow-hidden rounded-xl border bg-muted/40">
                    {/* Private session-authenticated endpoint cannot go through next/image optimizer. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={slot.category}
                      className="aspect-video w-full object-cover"
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      size="icon-sm"
                      aria-label={`Perbesar foto ${slot.category}`}
                      onClick={() => setPreview({ src, title: slot.category })}
                      className="absolute right-2 bottom-2"
                    >
                      <Expand className="size-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex aspect-video flex-col items-center justify-center gap-1 rounded-xl border border-dashed bg-muted/20 px-4 text-center text-xs text-muted-foreground">
                    <Camera className="size-5" aria-hidden="true" />
                    <span>Belum ada foto terunggah</span>
                  </div>
                )}

                <Field label="Keterangan">
                  <Input
                    disabled={readOnly}
                    placeholder="Keterangan singkat foto"
                    value={entry.caption}
                    onChange={(e) => updateEntry(slot.id, { caption: e.target.value })}
                  />
                </Field>
                <Field label="Waktu ambil">
                  <Input
                    disabled={readOnly}
                    placeholder="Contoh: 09 Okt 2026 15.05 WIB"
                    value={entry.takenAt}
                    onChange={(e) => updateEntry(slot.id, { takenAt: e.target.value })}
                  />
                </Field>

                {err && (
                  <p role="alert" className="text-xs text-destructive">
                    {err}
                  </p>
                )}
              </CardContent>

              {!readOnly && (
                <CardFooter className="flex flex-wrap items-center justify-between gap-2">
                  <label className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-input-border bg-background px-3 text-xs font-medium text-foreground hover:bg-muted focus-within:ring-[3px] focus-within:ring-ring/50">
                    <Upload className="size-3.5" aria-hidden="true" />
                    <span>{isBusy ? 'Mengunggah...' : src ? 'Ganti Foto' : 'Unggah Foto'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      disabled={isBusy}
                      className="sr-only"
                      onChange={(e) => {
                        const chosen = e.target.files?.[0]
                        e.target.value = ''
                        handleFileSelect(slot.id, chosen)
                      }}
                    />
                  </label>
                  {src && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={isBusy}
                      onClick={() => handleDeletePhoto(slot.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 data-icon="inline-start" aria-hidden="true" />
                      Hapus
                    </Button>
                  )}
                </CardFooter>
              )}
            </Card>
          )
        })}
      </div>

      <Dialog open={preview !== null} onOpenChange={(next) => !next && setPreview(null)}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>{preview?.title ?? 'Pratinjau Foto'}</DialogTitle>
            <DialogDescription>Dokumentasi lapangan pengukuran energi IoT.</DialogDescription>
          </DialogHeader>
          {preview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview.src}
              alt={preview.title}
              className="max-h-[70dvh] w-full rounded-lg object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
