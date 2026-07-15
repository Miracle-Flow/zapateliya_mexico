import Link from "next/link"
import Photo from "@/components/Photo"
import { PRODUCTS, PHONE_TEL, PHONE } from "@/lib/constants"

export default function FeaturedProducts() {
  return (
    <section className="bg-w-paper py-24 px-6 border-y border-w-dark/10">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <p className="text-w-red uppercase tracking-[0.35em] text-xs mb-3 font-semibold">
              On the Shelves Now
            </p>
            <h2 className="font-display text-w-dark font-bold text-4xl md:text-5xl">
              Lo Nuevo
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-w-dark font-semibold border-b-2 border-w-red hover:text-w-red uppercase tracking-widest text-sm transition-colors pb-1 whitespace-nowrap"
          >
            Full Collection →
          </Link>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, i) => (
            <div
              key={product.id}
              className={`group photo-frame p-3 pb-4 transition-transform duration-300 hover:-translate-y-1.5 ${
                i % 3 === 0 ? "rotate-[0.6deg]" : i % 3 === 1 ? "-rotate-[0.5deg]" : "rotate-[0.3deg]"
              } hover:rotate-0`}
            >
              {/* Photo */}
              <div className={`relative overflow-hidden ${product.tall ? "aspect-[3/4]" : "aspect-square"}`}>
                <Photo
                  src={product.image}
                  alt={product.name}
                  className="group-hover:scale-[1.03] transition-transform duration-500"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-w-red text-w-cream text-[11px] font-bold uppercase tracking-wider px-2.5 py-1">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="pt-4 px-1">
                <p className="text-w-tan text-[11px] uppercase tracking-[0.25em] mb-1">
                  {product.category}
                </p>
                <h3 className="text-w-dark font-display font-semibold text-xl">
                  {product.name}
                </h3>
                <p className="text-w-dark/60 text-sm mt-1.5 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA — it's a real store, so point people at it */}
        <div className="text-center mt-16">
          <p className="text-w-dark/60 text-sm mb-5">
            Sizes and colors change weekly — call or come by for what&apos;s in today.
          </p>
          <a
            href={PHONE_TEL}
            className="inline-block bg-w-dark text-w-cream hover:bg-w-red font-bold uppercase tracking-widest text-sm px-10 py-4 transition-colors duration-300"
          >
            Call the Shop · {PHONE}
          </a>
        </div>
      </div>
    </section>
  )
}
