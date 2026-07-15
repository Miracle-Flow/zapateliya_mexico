import {
  ADDRESS,
  HOURS,
  PHONE,
  PHONE_TEL,
  MAPS_URL,
  INSTAGRAM,
  INSTAGRAM_HANDLE,
} from "@/lib/constants"

export default function VisitUs() {
  return (
    <section className="bg-w-green text-w-cream py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-w-gold uppercase tracking-[0.35em] text-xs mb-3 font-semibold">
            Ven a Vernos
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl">Visit the Shop</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {/* Address */}
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-w-cream/25 hover:border-w-gold p-8 transition-colors group"
          >
            <p className="text-w-gold text-xs uppercase tracking-[0.25em] mb-3">Address</p>
            <p className="font-display text-xl leading-snug">{ADDRESS}</p>
            <p className="text-w-cream/60 text-sm mt-3 group-hover:text-w-gold transition-colors">
              Open in Maps →
            </p>
          </a>

          {/* Hours */}
          <div className="border border-w-cream/25 p-8">
            <p className="text-w-gold text-xs uppercase tracking-[0.25em] mb-3">Hours</p>
            <p className="font-display text-xl leading-snug">{HOURS}</p>
            <p className="text-w-cream/60 text-sm mt-3">Walk-ins always welcome</p>
          </div>

          {/* Contact */}
          <a
            href={PHONE_TEL}
            className="border border-w-cream/25 hover:border-w-gold p-8 transition-colors group"
          >
            <p className="text-w-gold text-xs uppercase tracking-[0.25em] mb-3">Call Us</p>
            <p className="font-display text-xl leading-snug">{PHONE}</p>
            <p className="text-w-cream/60 text-sm mt-3 group-hover:text-w-gold transition-colors">
              Ask about sizes & new arrivals
            </p>
          </a>
        </div>

        <p className="text-center mt-10 text-w-cream/60 text-sm">
          Follow the shop on Instagram —{" "}
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="text-w-gold hover:text-w-cream transition-colors"
          >
            {INSTAGRAM_HANDLE}
          </a>
        </p>
      </div>
    </section>
  )
}
