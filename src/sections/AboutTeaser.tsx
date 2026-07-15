import Link from "next/link"

export default function AboutTeaser() {
  return (
    <section className="relative bg-w-cream paper-grain py-28 px-6 overflow-hidden">
      {/* Oversized decorative star */}
      <div
        className="absolute -right-24 top-1/2 -translate-y-1/2 text-w-red/[0.06] select-none pointer-events-none font-display"
        style={{ fontSize: "34vw", lineHeight: 1 }}
        aria-hidden
      >
        ★
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        <p className="text-w-red uppercase tracking-[0.35em] text-xs mb-4 font-semibold">
          Nuestra Historia
        </p>
        <h2 className="font-display text-w-dark font-bold text-4xl md:text-5xl leading-tight">
          From México,<br />to Roosevelt Avenue
        </h2>
        <div className="w-14 h-[3px] bg-w-red mx-auto my-8" />
        <p className="text-w-dark/75 text-lg leading-relaxed max-w-xl mx-auto">
          Walls of botas floor to ceiling, tejanas stacked by the dozen, cintos
          in every leather you can name. We&apos;re a family shop in the heart of
          Jackson Heights — the kind of place where you get fitted by someone
          who&apos;s been doing this for decades, and walk out with boots that
          last just as long.
        </p>
        <Link
          href="/about"
          className="inline-block mt-10 text-w-dark font-semibold border-b-2 border-w-red hover:text-w-red uppercase tracking-widest text-sm transition-colors pb-1"
        >
          Meet the Shop →
        </Link>
      </div>
    </section>
  )
}
