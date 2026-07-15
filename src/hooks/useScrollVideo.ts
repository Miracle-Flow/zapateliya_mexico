"use client"

import { useEffect, useRef } from "react"

// ─────────────────────────────────────────────────────────────
// useFrameExtract
//
// Seeks through the hidden <video> frame-by-frame and captures
// each one as an ImageBitmap (GPU-resident, instant to draw).
//
// Why this works:
//   video.currentTime seeking is async — the browser decodes the
//   frame AFTER you set it, so display always lags scroll.
//   ImageBitmap objects live on the GPU. ctx.drawImage(bitmap) is
//   a synchronous blit — zero decode time, zero lag.
//   This is exactly how Apple's scroll animations work.
//
// @param videoRef   Hidden <video> element (src set, preload="auto")
// @param fps        Frames to capture per second of video (default 24)
// @param onProgress Called with 0-100 during extraction
// @param onDone     Called with the finished ImageBitmap[] array
// ─────────────────────────────────────────────────────────────
export function useFrameExtract(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  {
    fps = 24,
    onProgress,
    onDone,
  }: {
    fps?: number
    onProgress?: (pct: number) => void
    onDone: (frames: ImageBitmap[]) => void
  }
) {
  const doneRef = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || doneRef.current) return

    // Offscreen canvas for grabbing pixels
    const offscreen = document.createElement("canvas")
    const ctx = offscreen.getContext("2d", { alpha: false })!

    const extract = async () => {
      // Wait for metadata (need duration + dimensions)
      if (video.readyState < 1) {
        await new Promise<void>((res) =>
          video.addEventListener("loadedmetadata", () => res(), { once: true })
        )
      }

      const duration = video.duration
      const totalFrames = Math.ceil(duration * fps)
      offscreen.width = video.videoWidth
      offscreen.height = video.videoHeight

      const frames: ImageBitmap[] = []

      for (let i = 0; i < totalFrames; i++) {
        // Seek to this frame's timestamp
        video.currentTime = (i / (totalFrames - 1)) * duration

        await new Promise<void>((res) =>
          video.addEventListener("seeked", () => res(), { once: true })
        )

        // Grab the decoded frame → GPU bitmap
        ctx.drawImage(video, 0, 0, offscreen.width, offscreen.height)
        const bitmap = await createImageBitmap(offscreen)
        frames.push(bitmap)

        onProgress?.(Math.round(((i + 1) / totalFrames) * 100))
      }

      doneRef.current = true
      onDone(frames)
    }

    extract()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

// ─────────────────────────────────────────────────────────────
// useScrollCanvas
//
// On every scroll event, picks the right frame index from the
// pre-extracted array and blits it to the canvas in one rAF.
// ctx.drawImage(ImageBitmap) is ~0.1ms — effectively instant.
// ─────────────────────────────────────────────────────────────
export function useScrollCanvas(
  containerRef: React.RefObject<HTMLElement | null>,
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  framesRef: React.RefObject<ImageBitmap[]>
) {
  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext("2d", { alpha: false })!
    let pending = false

    const draw = () => {
      const frames = framesRef.current
      if (!frames.length) { pending = false; return }

      const scrollable = container.offsetHeight - window.innerHeight
      if (scrollable <= 0) { pending = false; return }

      const scrolled = Math.max(0, -container.getBoundingClientRect().top)
      const progress = Math.min(scrolled / scrollable, 1)
      const index = Math.min(
        Math.round(progress * (frames.length - 1)),
        frames.length - 1
      )

      ctx.drawImage(frames[index], 0, 0, canvas.width, canvas.height)
      pending = false
    }

    const onScroll = () => {
      if (pending) return
      pending = true
      requestAnimationFrame(draw)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [containerRef, canvasRef, framesRef])
}
