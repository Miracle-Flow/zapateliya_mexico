import Link from "next/link"

// Placeholder grid — replace with real lifestyle photos
const LOOKS = [
  { id: 1, label: "Desert Rider" },
  { id: 2, label: "Lone Star" },
  { id: 3, label: "Vaquero Heat" },
  { id: 4, label: "Rodeo Night" },
  { id: 5, label: "Range Classic" },
  { id: 6, label: "El Diablo" },
]

export default function LookbookTeaser() {
  return (
    <section className="bg-w-brown py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <p className="text-w-gold uppercase tracking-[0.3em] text-sm mb-3">The Looks</p>
            <h2 className="font-display text-w-cream font-bold text-4xl md:text-5xl">
              Wear the West
            </h2>
          </div>
          <Link
            href="/lookbook"
            className="text-w-gold hover:text-w-cream border-b border-w-gold hover:border-w-cream uppercase tracking-widest text-sm transition-colors pb-1 whitespace-nowrap"
          >
            Full Lookbook →
          </Link>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {LOOKS.map((look, i) => (
            <div
              key={look.id}
              className={`relative rounded-lg overflow-hidden bg-w-dark border border-w-saddle/20 group cursor-pointer hover:border-w-gold/50 transition-all ${
                i === 0 || i === 3 ? "aspect-[3/4]" : "aspect-square"
              }`}
            >
              {/* Placeholder — swap with <Image> when photos are ready */}
              <div className="absolute inset-0 bg-gradient-to-br from-w-saddle/10 via-w-dark to-w-brown flex items-end p-4">
                <span className="text-w-gold/20 text-6xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none">
                  🤠
                </span>
                <span className="relative text-w-cream/0 group-hover:text-w-cream text-xs uppercase tracking-widest transition-all duration-300">
                  {look.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
