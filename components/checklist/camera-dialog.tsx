'use client'

import { useEffect, useRef, useState } from 'react'
import { Camera, RefreshCw, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const MAX_SIDE = 1600

type CameraState = { status: 'starting' } | { status: 'live' } | { status: 'error'; message: string }

function cameraSupported(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.mediaDevices?.getUserMedia === 'function'
}

function describeError(err: unknown): string {
  const name = (err as { name?: string } | null)?.name
  if (name === 'NotAllowedError' || name === 'SecurityError') {
    return 'Izin kamera ditolak. Izinkan kamera untuk situs ini di pengaturan browser, lalu buka kamera lagi.'
  }
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'Kamera tidak ditemukan di perangkat ini.'
  if (name === 'NotReadableError') return 'Kamera sedang dipakai aplikasi lain. Tutup aplikasi itu lalu coba lagi.'
  return 'Kamera tidak bisa dibuka. Unggah foto dari file sebagai gantinya.'
}

export function CameraDialog({
  title,
  onCapture,
  onClose,
}: {
  title: string
  onCapture: (file: File) => void
  onClose: () => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [state, setState] = useState<CameraState>(() =>
    cameraSupported()
      ? { status: 'starting' }
      : { status: 'error', message: 'Kamera hanya bisa dipakai lewat HTTPS atau localhost.' }
  )
  const [deviceId, setDeviceId] = useState('')
  const [cameras, setCameras] = useState<MediaDeviceInfo[]>([])
  const [frozen, setFrozen] = useState(false)

  useEffect(() => {
    if (!cameraSupported()) return
    let cancelled = false
    let stream: MediaStream | null = null

    navigator.mediaDevices
      .getUserMedia({
        audio: false,
        video: deviceId
          ? { deviceId: { exact: deviceId }, width: { ideal: 1920 }, height: { ideal: 1080 } }
          : { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } },
      })
      .then(async (opened) => {
        if (cancelled) {
          opened.getTracks().forEach((t) => t.stop())
          return
        }
        stream = opened
        const video = videoRef.current
        if (video) {
          video.srcObject = opened
          await video.play().catch(() => undefined)
        }
        const all = await navigator.mediaDevices.enumerateDevices().catch(() => [])
        if (cancelled) return
        setCameras(all.filter((d) => d.kind === 'videoinput'))
        setState({ status: 'live' })
      })
      .catch((err: unknown) => {
        if (!cancelled) setState({ status: 'error', message: describeError(err) })
      })

    return () => {
      cancelled = true
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [deviceId])

  function switchCamera() {
    if (cameras.length < 2) return
    const index = cameras.findIndex((c) => c.deviceId === deviceId)
    const next = cameras[(index + 1) % cameras.length]
    setFrozen(false)
    setState({ status: 'starting' })
    setDeviceId(next.deviceId)
  }

  function snap() {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas || !video.videoWidth) return
    const scale = Math.min(1, MAX_SIDE / Math.max(video.videoWidth, video.videoHeight))
    canvas.width = Math.round(video.videoWidth * scale)
    canvas.height = Math.round(video.videoHeight * scale)
    canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height)
    setFrozen(true)
  }

  function usePhoto() {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.toBlob(
      (blob) => {
        if (!blob) return
        onCapture(new File([blob], 'kamera.jpg', { type: 'image/jpeg' }))
        onClose()
      },
      'image/jpeg',
      0.85
    )
  }

  const live = state.status === 'live'

  return (
    <Dialog open onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Ambil Foto</DialogTitle>
          <DialogDescription>{title}</DialogDescription>
        </DialogHeader>

        <div className="relative overflow-hidden rounded-xl border bg-muted">
          <video
            ref={videoRef}
            playsInline
            muted
            autoPlay
            aria-label="Pratinjau kamera"
            className={frozen ? 'hidden' : 'aspect-video w-full object-cover'}
          />
          <canvas ref={canvasRef} aria-label="Foto yang diambil" className={frozen ? 'aspect-video w-full object-cover' : 'hidden'} />
          {state.status === 'starting' && (
            <p role="status" className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
              Membuka kamera
            </p>
          )}
          {state.status === 'error' && (
            <p role="alert" className="flex aspect-video items-center justify-center p-6 text-center text-sm text-destructive">
              {state.message}
            </p>
          )}
        </div>

        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose>
          {live && !frozen && cameras.length > 1 && (
            <Button type="button" variant="outline" onClick={switchCamera}>
              <RefreshCw data-icon="inline-start" aria-hidden="true" />
              Ganti kamera
            </Button>
          )}
          {live && !frozen && (
            <Button type="button" onClick={snap}>
              <Camera data-icon="inline-start" aria-hidden="true" />
              Ambil foto
            </Button>
          )}
          {frozen && (
            <>
              <Button type="button" variant="outline" onClick={() => setFrozen(false)}>
                <RotateCcw data-icon="inline-start" aria-hidden="true" />
                Ulangi
              </Button>
              <Button type="button" onClick={usePhoto}>
                Pakai foto
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
