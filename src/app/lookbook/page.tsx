import Photo from "@/components/Photo"
import { PRODUCTS, VOGUE_IMAGE, INSTAGRAM, INSTAGRAM_HANDLE } from "@/lib/constants"

export const metadata = { title: "Lookbook" }

// Vogue shot first, then the product photos
const LOOKS = [
  { src: VOGUE_IMAGE, label: "Vogue México y Latinoamérica", tall: true },
  ...PRODUCTS.map((p) => ({ src: p.image, label: p.name, tall: p.tall })),
]

export default function LookbookPage() {
  return (
    <div className="min-h-screen bg-w-cream paper-grain pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-w-red uppercase tracking-[0.35em] text-xs mb-3 font-semibold">
            The Looks
          </p>
          <h1 className="font-display text-w-dark font-bold text-5xl md:text-6xl">Lookbook</h1>
          <div className="w-14 h-[3px] bg-w-red mx-auto mt-8" />
        </div>

        <div className="columns-2 md:columns-3 gap-6 [&>*]:mb-6">
          {LOOKS.map((look, i) => (
            <figure
              key={look.src}
              className={`photo-frame break-inside-avoid p-3 pb-4 transition-transform duration-300 hover:-translate-y-1 ${
                i % 2 === 0 ? "rotate-[0.5deg]" : "-rotate-[0.5deg]"
              } hover:rotate-0`}
            >
              <div className={look.tall ? "aspect-[3/4]" : "aspect-square"}>
                <Photo src={look.src} alt={look.label} />
              </div>
              <figcaption className="pt-3 text-center text-w-tan text-[11px] uppercase tracking-[0.2em]">
                {look.label}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="text-center mt-14 text-w-dark/60 text-sm">
          More on Instagram —{" "}
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="text-w-red hover:text-w-dark font-semibold transition-colors"
          >
            {INSTAGRAM_HANDLE}
          </a>
        </p>
      </div>
    </div>
  )
}
