import Photo from "@/components/Photo"
import { VOGUE_IMAGE, INSTAGRAM } from "@/lib/constants"

export default function VogueFeature() {
  return (
    <section className="bg-w-cream paper-grain py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">

        {/* Photo — slight tilt so it reads like a pinned magazine page */}
        <div className="relative order-2 md:order-1">
          <div className="absolute -inset-3 bg-w-red/10 -rotate-2" aria-hidden />
          <figure className="photo-frame relative p-3 pb-5 -rotate-1 hover:rotate-0 transition-transform duration-500">
            <div className="aspect-[4/5]">
              <Photo src={VOGUE_IMAGE} alt="Vogue México shoot inside the store" />
            </div>
            <figcaption className="mt-3 text-center text-w-tan text-[11px] uppercase tracking-[0.25em]">
              Vogue México y Latinoamérica · shot in our store
            </figcaption>
          </figure>
        </div>

        {/* Copy */}
        <div className="order-1 md:order-2">
          <p className="text-w-red uppercase tracking-[0.35em] text-xs mb-4 font-semibold">
            As Seen In
          </p>
          <h2 className="font-display font-bold text-w-dark leading-[1.05] text-5xl md:text-6xl lg:text-7xl">
            VOGUE
          </h2>
          <p className="font-display italic text-w-tan text-lg mt-1">
            México y Latinoamérica
          </p>
          <div className="w-14 h-[3px] bg-w-red my-8" />
          <p className="text-w-dark/80 text-lg leading-relaxed max-w-md">
            When Vogue came looking for the real thing, they found it between
            our boot walls and belt racks on Roosevelt Avenue. No set dressing
            needed — this is what the shop looks like every day.
          </p>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 text-w-dark font-semibold border-b-2 border-w-red hover:text-w-red uppercase tracking-widest text-sm transition-colors pb-1"
          >
            See the post →
          </a>
        </div>
      </div>
    </section>
  )
}
