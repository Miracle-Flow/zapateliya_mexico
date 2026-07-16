"use client"

import { useRef, useEffect } from "react"
import { SITE_TAGLINE } from "@/lib/constants"

export default function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 0.5
  }, [])

  return (
    <div className="relative h-screen w-full overflow-hidden bg-w-dark">

      <video
        ref={videoRef}
        src="/video/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(26,16,8,0.25) 0%, rgba(26,16,8,0.0) 40%, rgba(26,16,8,0.75) 100%)",
        }}
      />

      {/* Hero text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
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
  )
}
