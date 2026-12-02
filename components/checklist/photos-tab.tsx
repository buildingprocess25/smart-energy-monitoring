'use client'

import { useMemo, useState } from 'react'
import { Camera, Expand, ImagePlus, Plus, Trash2, Upload } from 'lucide-react'
import { createAttachment, MAX_ATTACHMENTS_PER_CHECKLIST, type Attachment } from '@/lib/checklist-equipment'
import { CameraDialog } from '@/components/checklist/camera-dialog'
import { Field } from '@/components/form-controls'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const MAX_DIMENSION = 1600
const CUSTOM = '__custom__'

export async function compressPhoto(file: Blob): Promise<Blob> {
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

export function nowJakartaStamp(): string {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())
}

function newAttachmentId(): string {
  return `att${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`
}

export function PhotosTab({
  checklistId,
  attachments,
  categories,
  readOnly,
  ensureSaved,
  onChange,
}: {
  checklistId: string | null
  attachments: Attachment[]
  categories: string[]
  readOnly: boolean
  ensureSaved: () => Promise<string | null>
  onChange: (update: (prev: Attachment[]) => Attachment[]) => void
}) {
  const [template, setTemplate] = useState(CUSTOM)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [version, setVersion] = useState<Record<string, number>>({})
  const [preview, setPreview] = useState<{ src: string; title: string } | null>(null)
  const [camera, setCamera] = useState<Attachment | null>(null)

  const templateItems = useMemo(
    () => [{ value: CUSTOM, label: 'Kategori sendiri' }, ...categories.map((c) => ({ value: c, label: c }))],
    [categories]
  )
  const photoCount = attachments.filter((a) => a.fileName).length
  const full = attachments.length >= MAX_ATTACHMENTS_PER_CHECKLIST

  function patch(id: string, next: Partial<Attachment>) {
    onChange((prev) => prev.map((a) => (a.id === id ? { ...a, ...next } : a)))
  }

  function add(category: string, afterId?: string) {
    const created = createAttachment(newAttachmentId(), category)
    onChange((prev) => {
      if (!afterId) return [...prev, created]
      const index = prev.findIndex((a) => a.id === afterId)
      return index < 0 ? [...prev, created] : [...prev.slice(0, index + 1), created, ...prev.slice(index + 1)]
    })
  }

  function fail(id: string, err: unknown) {
    setErrors((prev) => ({
      ...prev,
      [id]: err instanceof TypeError ? 'Server tidak bisa dihubungi.' : (err as Error).message,
    }))
  }

  async function upload(item: Attachment, file: Blob, name: string) {
    setBusyId(item.id)
    setErrors((prev) => ({ ...prev, [item.id]: '' }))
    try {
      const activeId = await ensureSaved()
      if (!activeId) {
        setErrors((prev) => ({ ...prev, [item.id]: 'Isi Nama lokasi di tab Peralatan dulu sebelum mengunggah foto.' }))
        return
      }
      const compressed = await compressPhoto(file)
      const formData = new FormData()
      formData.append('file', compressed, name)
      formData.append('caption', item.caption)
      formData.append('takenAt', item.takenAt || `${nowJakartaStamp()} WIB`)
      const res = await fetch(`/api/checklists/${encodeURIComponent(activeId)}/photos/${encodeURIComponent(item.id)}`, {
        method: 'POST',
        body: formData,
      })
      const data = (await res.json().catch(() => null)) as { photo?: Attachment; error?: string } | null
      if (!res.ok || !data?.photo) throw new Error(data?.error ?? 'Foto gagal diunggah.')
      patch(item.id, data.photo)
      setVersion((prev) => ({ ...prev, [item.id]: Date.now() }))
    } catch (err) {
      fail(item.id, err)
    } finally {
      setBusyId(null)
    }
  }

  async function remove(item: Attachment) {
    if (item.fileName && checklistId) {
      setBusyId(item.id)
      try {
        const res = await fetch(
          `/api/checklists/${encodeURIComponent(checklistId)}/photos/${encodeURIComponent(item.id)}`,
          { method: 'DELETE' }
        )
        const data = (await res.json().catch(() => null)) as { error?: string } | null
        if (!res.ok) throw new Error(data?.error ?? 'Foto gagal dihapus.')
      } catch (err) {
        fail(item.id, err)
        setBusyId(null)
        return
      }
      setBusyId(null)
    }
    onChange((prev) => prev.filter((a) => a.id !== item.id))
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 rounded-2xl bg-card p-4 ring-1 ring-foreground/10">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-foreground">Lampiran Foto Dokumentasi</h2>
            <p className="text-xs text-muted-foreground">
              Tambahkan foto sesuai kebutuhan. Pilih kategori dari template agar cepat, atau tulis kategori sendiri. Foto
              diambil dengan kamera atau dari file, dan dikompresi ringan sebelum disimpan.
            </p>
          </div>
          <Badge variant="outline" className="gap-1.5 tabular-nums">
            <Camera className="size-3.5" aria-hidden="true" />
            {photoCount} foto
          </Badge>
        </div>

        {!readOnly && (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <span className="text-sm leading-none font-medium">Kategori foto</span>
              <Select items={templateItems} value={template} onValueChange={(v) => v !== null && setTemplate(v)}>
                <SelectTrigger aria-label="Template kategori foto" className="w-full min-w-0">
                  <SelectValue className="truncate" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {templateItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <Button type="button" disabled={full} onClick={() => add(template === CUSTOM ? '' : template)}>
              <Plus data-icon="inline-start" aria-hidden="true" />
              Tambah foto
            </Button>
          </div>
        )}
      </div>

      {attachments.length === 0 ? (
        <div className="flex flex-col items-start gap-1 rounded-lg border border-dashed p-6">
          <p className="text-sm font-medium text-foreground">Belum ada foto lampiran.</p>
          <p className="max-w-prose text-sm text-muted-foreground">
            {readOnly
              ? 'Auditor akan menambahkan foto dokumentasi untuk checklist ini.'
              : 'Pilih kategori di atas lalu tekan Tambah foto. Kategori yang sama bisa ditambah berkali-kali.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {attachments.map((item, idx) => {
            const src =
              checklistId && item.fileName
                ? `/api/checklists/${encodeURIComponent(checklistId)}/photos/${encodeURIComponent(item.id)}?v=${version[item.id] ?? 0}`
                : null
            const busy = busyId === item.id
            const title = item.category || `Foto ${idx + 1}`
            return (
              <Card key={item.id}>
                <CardHeader>
                  <Field label={`Kategori foto ${idx + 1}`}>
                    <Input
                      list="photo-category-templates"
                      disabled={readOnly}
                      placeholder="Contoh: Panel utama"
                      value={item.category}
                      onChange={(e) => patch(item.id, { category: e.target.value })}
                    />
                  </Field>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-3">
                  {src ? (
                    <div className="relative overflow-hidden rounded-xl border bg-muted/40">
                      {/* Private session-authenticated endpoint cannot go through next/image optimizer. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={title} className="aspect-video w-full object-cover" />
                      <Button
                        type="button"
                        variant="secondary"
                        size="icon-sm"
                        aria-label={`Perbesar foto ${title}`}
                        onClick={() => setPreview({ src, title })}
                        className="absolute right-2 bottom-2"
                      >
                        <Expand aria-hidden="true" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex aspect-video flex-col items-center justify-center gap-1 rounded-xl border border-dashed bg-muted/20 px-4 text-center text-xs text-muted-foreground">
                      <ImagePlus className="size-5" aria-hidden="true" />
                      <span>Belum ada foto</span>
                    </div>
                  )}

                  <Field label="Keterangan">
                    <Input
                      disabled={readOnly}
                      placeholder="Keterangan singkat foto"
                      value={item.caption}
                      onChange={(e) => patch(item.id, { caption: e.target.value })}
                    />
                  </Field>
                  <Field label="Waktu ambil">
                    <Input
                      disabled={readOnly}
                      placeholder="Terisi otomatis saat foto diunggah"
                      value={item.takenAt}
                      onChange={(e) => patch(item.id, { takenAt: e.target.value })}
                    />
                  </Field>

                  {errors[item.id] && (
                    <p role="alert" className="text-xs text-destructive">
                      {errors[item.id]}
                    </p>
                  )}
                </CardContent>

                {!readOnly && (
                  <CardFooter className="flex flex-wrap items-center gap-2">
                    <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => setCamera(item)}>
                      <Camera data-icon="inline-start" aria-hidden="true" />
                      Kamera
                    </Button>
                    <label className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-input-border bg-background px-3 text-sm font-medium text-foreground hover:bg-muted focus-within:ring-[3px] focus-within:ring-ring/50">
                      <Upload className="size-3.5" aria-hidden="true" />
                      <span>{busy ? 'Mengunggah' : src ? 'Ganti file' : 'Unggah file'}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        disabled={busy}
                        className="sr-only"
                        onChange={(e) => {
                          const chosen = e.target.files?.[0]
                          e.target.value = ''
                          if (chosen) void upload(item, chosen, chosen.name || `${item.id}.jpg`)
                        }}
                      />
                    </label>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={full}
                      onClick={() => add(item.category, item.id)}
                      aria-label={`Tambah foto lagi untuk ${title}`}
                    >
                      <Plus data-icon="inline-start" aria-hidden="true" />
                      Tambah lagi
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      disabled={busy}
                      aria-label={`Hapus ${title}`}
                      onClick={() => void remove(item)}
                      className="ml-auto text-destructive hover:text-destructive"
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </CardFooter>
                )}
              </Card>
            )
          })}
        </div>
      )}

      <datalist id="photo-category-templates">
        {categories.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>

      {camera && (
        <CameraDialog
          title={camera.category || 'Foto lampiran'}
          onClose={() => setCamera(null)}
          onCapture={(file) => void upload(camera, file, file.name)}
        />
      )}

      <Dialog open={preview !== null} onOpenChange={(next) => !next && setPreview(null)}>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>{preview?.title ?? 'Pratinjau Foto'}</DialogTitle>
            <DialogDescription>Dokumentasi lapangan pengukuran energi IoT.</DialogDescription>
          </DialogHeader>
          {preview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview.src} alt={preview.title} className="max-h-[70dvh] w-full rounded-lg object-contain" />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
