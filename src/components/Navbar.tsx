"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { NAV_LINKS, SITE_NAME, PHONE, PHONE_TEL } from "@/lib/constants"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  // Only the homepage has the dark video hero behind the navbar
  const overHero = pathname === "/" && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const linkColor = overHero
    ? "text-w-cream/90 hover:text-white"
    : "text-w-dark/80 hover:text-w-red"

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        overHero
          ? "bg-transparent py-5"
          : "bg-w-cream/95 backdrop-blur-sm border-b border-w-dark/10 py-3 shadow-[0_1px_0_rgba(36,21,10,0.05)]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="group flex flex-col leading-none">
          <span
            className={`font-display font-bold text-lg md:text-xl tracking-wide transition-colors ${
              overHero ? "text-w-cream" : "text-w-dark"
            }`}
          >
            {SITE_NAME}
          </span>
          <span
            className={`text-[10px] uppercase tracking-[0.35em] mt-1 transition-colors ${
              overHero ? "text-w-cream/60" : "text-w-red"
            }`}
          >
            Jackson Heights · NYC
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm uppercase tracking-widest transition-colors ${linkColor} ${
                pathname === link.href ? "underline underline-offset-8 decoration-w-red decoration-2" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={PHONE_TEL}
            className={`text-sm font-bold uppercase tracking-widest px-5 py-2 transition-colors ${
              overHero
                ? "bg-w-cream text-w-dark hover:bg-white"
                : "bg-w-red text-w-cream hover:bg-w-dark"
            }`}
          >
            {PHONE}
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden p-2 ${overHero ? "text-w-cream" : "text-w-dark"}`}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-w-cream border-t border-w-dark/10 px-6 py-6 flex flex-col gap-4 shadow-lg">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-w-dark/80 hover:text-w-red text-sm uppercase tracking-widest transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={PHONE_TEL}
            onClick={() => setMenuOpen(false)}
            className="bg-w-red text-w-cream text-sm font-bold uppercase tracking-widest px-5 py-3 text-center"
          >
            Call · {PHONE}
          </a>
        </div>
      )}
    </header>
  )
}
