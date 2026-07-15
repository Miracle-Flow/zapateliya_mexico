"use client"

import { useState } from "react"

/**
 * Plain <img> with a graceful fallback while a photo is missing
 * from /public/images. Drop the file in with the exact filename
 * and it appears — no code changes needed.
 */
export default function Photo({
  src,
  alt,
  className = "",
}: {
  src: string
  alt: string
  className?: string
}) {
  const [missing, setMissing] = useState(false)

  if (missing) {
    const filename = src.split("/").pop()
    return (
      <div className={`photo-fallback ${className}`}>
        <span className="text-w-tan/80 text-xs uppercase tracking-[0.2em]">{alt}</span>
        <span className="text-w-tan/50 text-[11px]">
          add photo: <code>public/images/{filename}</code>
        </span>
      </div>
    )
  }

  /* eslint-disable-next-line @next/next/no-img-element */
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setMissing(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  )
}
