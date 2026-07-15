"use client"

import { useRef, useState, useEffect } from "react"
import { useFrameExtract, useScrollCanvas } from "@/hooks/useScrollVideo"
import { SITE_TAGLINE } from "@/lib/constants"

export default function VideoHero() {
  const containerRef  = useRef<HTMLDivElement>(null)
  const canvasRef     = useRef<HTMLCanvasElement>(null)
  const videoRef      = useRef<HTMLVideoElement>(null)
  const framesRef     = useRef<ImageBitmap[]>([])

  const [loadPct, setLoadPct] = useState(0)   // 0-100 during extraction
  const [ready,   setReady]   = useState(false) // true once all frames captured

  // ── 1. Extract frames from video into GPU bitmaps ──────────
  useFrameExtract(videoRef, {
    fps: 24,
    onProgress: setLoadPct,
    onDone: (frames) => {
      framesRef.current = frames

      // Size canvas to video's native resolution
      const canvas = canvasRef.current
      const video  = videoRef.current
      if (canvas && video) {
        canvas.width  = video.videoWidth
        canvas.height = video.videoHeight
      }

      // Draw frame 0 immediately so there's no flash on reveal
      const ctx = canvas?.getContext("2d", { alpha: false })
      if (ctx && frames[0]) ctx.drawImage(frames[0], 0, 0, canvas!.width, canvas!.height)

      setReady(true)
    },
  })

  // ── 2. On scroll, blit the right frame to canvas ───────────
  useScrollCanvas(containerRef, canvasRef, framesRef)

  return (
    // Tall container creates the scroll room (400vh = ~4 screen-heights of travel)
    <div ref={containerRef} style={{ height: "400vh" }}>

      {/* Sticky frame — stays pinned to top while user scrolls the container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-w-dark">

        {/* Hidden video — only used for frame decoding, never displayed */}
        <video
          ref={videoRef}
          src="/video/hero.mp4"
          muted
          playsInline
          preload="auto"
          className="hidden"
        />

        {/* Canvas — this is what the user actually sees */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{
            objectFit: "cover",
            opacity: ready ? 1 : 0,
            transition: "opacity 0.4s ease",
          }}
        />

        {/* Loading screen — shown while frames are extracting */}
        {!ready && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-w-dark">
            <p className="font-display text-w-gold text-sm uppercase tracking-[0.3em]">
              Loading
            </p>

            {/* Progress bar */}
            <div className="w-48 h-0.5 bg-w-saddle/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-w-gold rounded-full transition-all duration-100"
                style={{ width: `${loadPct}%` }}
              />
            </div>

            <p className="text-w-tan/50 text-xs tabular-nums">{loadPct}%</p>
          </div>
        )}

        {/* Vignette overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(26,16,8,0.25) 0%, rgba(26,16,8,0.0) 40%, rgba(26,16,8,0.75) 100%)",
          }}
        />

        {/* Hero text */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
          style={{ opacity: ready ? 1 : 0, transition: "opacity 0.4s ease 0.1s" }}
        >
          <p className="text-w-gold uppercase tracking-[0.3em] text-sm md:text-base mb-4 font-display">
            Jackson Heights · Queens · NYC
          </p>
          <h1
            className="font-display text-w-cream font-bold leading-tight drop-shadow-lg"
            style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)" }}
          >
            {SITE_TAGLINE}
          </h1>
          <p className="text-w-cream/80 mt-6 text-base md:text-lg max-w-md drop-shadow">
            Hecho en México, worn in New York. The Roosevelt Ave botería
            featured in Vogue México y Latinoamérica.
          </p>

          {/* Scroll cue */}
          <div className="absolute bottom-10 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-w-gold text-xs uppercase tracking-widest">Scroll</span>
            <svg className="w-5 h-5 text-w-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

      </div>
    </div>
  )
}
