import {
  ADDRESS,
  HOURS,
  PHONE,
  PHONE_TEL,
  MAPS_URL,
  INSTAGRAM,
  INSTAGRAM_HANDLE,
} from "@/lib/constants"

export const metadata = { title: "Visit" }

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-w-cream paper-grain pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-w-red uppercase tracking-[0.35em] text-xs mb-3 font-semibold">
          Ven a Vernos
        </p>
        <h1 className="font-display text-w-dark font-bold text-5xl md:text-6xl mb-8">
          Visit the Shop
        </h1>
        <div className="w-14 h-[3px] bg-w-red mb-12" />

        <p className="text-w-dark/70 text-lg leading-relaxed max-w-2xl mb-12">
          The best way to shop with us is in person — sizes rotate weekly and
          the good stuff goes fast. Call ahead if you&apos;re after something
          specific and we&apos;ll set it aside.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="photo-frame p-8 hover:-translate-y-1 transition-transform group"
          >
            <p className="text-w-red uppercase tracking-widest text-xs mb-3 font-semibold">Address</p>
            <p className="font-display text-w-dark text-2xl leading-snug">{ADDRESS}</p>
            <p className="text-w-tan text-sm mt-4 group-hover:text-w-red transition-colors">
              Get directions →
            </p>
          </a>

          <a
            href={PHONE_TEL}
            className="photo-frame p-8 hover:-translate-y-1 transition-transform group"
          >
            <p className="text-w-red uppercase tracking-widest text-xs mb-3 font-semibold">Phone</p>
            <p className="font-display text-w-dark text-2xl leading-snug">{PHONE}</p>
            <p className="text-w-tan text-sm mt-4 group-hover:text-w-red transition-colors">
              Tap to call →
            </p>
          </a>

          <div className="photo-frame p-8">
            <p className="text-w-red uppercase tracking-widest text-xs mb-3 font-semibold">Hours</p>
            <p className="font-display text-w-dark text-2xl leading-snug">{HOURS}</p>
            <p className="text-w-tan text-sm mt-4">Walk-ins always welcome</p>
          </div>

          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="photo-frame p-8 hover:-translate-y-1 transition-transform group"
          >
            <p className="text-w-red uppercase tracking-widest text-xs mb-3 font-semibold">Instagram</p>
            <p className="font-display text-w-dark text-2xl leading-snug break-all">
              {INSTAGRAM_HANDLE}
            </p>
            <p className="text-w-tan text-sm mt-4 group-hover:text-w-red transition-colors">
              New arrivals posted weekly →
            </p>
          </a>
        </div>
      </div>
    </div>
  )
}
