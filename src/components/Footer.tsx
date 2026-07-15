import Link from "next/link"
import {
  NAV_LINKS,
  SITE_NAME,
  ADDRESS,
  HOURS,
  PHONE,
  PHONE_TEL,
  INSTAGRAM,
  INSTAGRAM_HANDLE,
  MAPS_URL,
} from "@/lib/constants"

export default function Footer() {
  return (
    <footer className="bg-w-dark text-w-cream">
      {/* Red accent stripe */}
      <div className="h-1.5 bg-w-red" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 py-16 px-6">
        {/* Brand */}
        <div>
          <p className="font-display font-bold text-2xl mb-1">{SITE_NAME}</p>
          <p className="text-[10px] uppercase tracking-[0.35em] text-w-gold mb-4">
            Jackson Heights · New York
          </p>
          <p className="text-w-cream/60 text-sm leading-relaxed max-w-xs">
            Botas, tejanas, cintos y camisas — hecho en México, worn in New York.
            As seen in Vogue México y Latinoamérica.
          </p>
        </div>

        {/* Nav */}
        <div>
          <p className="text-w-gold text-xs uppercase tracking-widest mb-5">Navigate</p>
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-w-cream/70 hover:text-w-cream text-sm transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Visit */}
        <div>
          <p className="text-w-gold text-xs uppercase tracking-widest mb-5">Visit the Shop</p>
          <address className="not-italic text-w-cream/70 text-sm leading-relaxed space-y-2">
            <p>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-w-cream transition-colors">
                {ADDRESS}
              </a>
            </p>
            <p>{HOURS}</p>
            <p>
              <a href={PHONE_TEL} className="hover:text-w-cream transition-colors">
                {PHONE}
              </a>
            </p>
          </address>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 text-w-cream/70 hover:text-w-gold transition-colors text-sm uppercase tracking-widest"
          >
            Instagram · {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-8 pt-6 border-t border-w-cream/10 flex flex-col md:flex-row justify-between gap-2">
        <p className="text-w-cream/40 text-xs">
          © {new Date().getFullYear()} {SITE_NAME} NYC. All rights reserved.
        </p>
        <p className="text-w-cream/40 text-xs">Hecho en México · Worn in New York</p>
      </div>
    </footer>
  )
}
