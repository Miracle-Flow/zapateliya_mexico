import Photo from "@/components/Photo"
import { PRODUCTS, PHONE, PHONE_TEL } from "@/lib/constants"

export const metadata = { title: "Shop" }

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-w-cream paper-grain pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-w-red uppercase tracking-[0.35em] text-xs mb-3 font-semibold">
            La Colección
          </p>
          <h1 className="font-display text-w-dark font-bold text-5xl md:text-6xl">Shop</h1>
          <p className="text-w-dark/60 mt-5 max-w-xl leading-relaxed">
            A taste of what&apos;s on the shelves — botas, tejanas, cintos and camisas.
            Stock rotates constantly, so call or come by for today&apos;s selection.
          </p>
          <div className="w-14 h-[3px] bg-w-red mt-8" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, i) => (
            <div
              key={product.id}
              className={`group photo-frame p-3 pb-4 transition-transform duration-300 hover:-translate-y-1.5 ${
                i % 2 === 0 ? "rotate-[0.5deg]" : "-rotate-[0.5deg]"
              } hover:rotate-0`}
            >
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
              <div className="pt-4 px-1">
                <p className="text-w-tan text-[11px] uppercase tracking-[0.25em] mb-1">
                  {product.category}
                </p>
                <h3 className="text-w-dark font-display font-semibold text-xl">{product.name}</h3>
                <p className="text-w-dark/60 text-sm mt-1.5 leading-relaxed">{product.description}</p>
                <a
                  href={PHONE_TEL}
                  className="inline-block mt-4 text-w-dark text-xs font-bold uppercase tracking-widest border-b-2 border-w-red hover:text-w-red transition-colors pb-0.5"
                >
                  Ask about this →
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 border-t border-w-dark/10 pt-12">
          <p className="text-w-dark/60 text-sm mb-5">
            Looking for a specific size, exotic leather, or custom fit?
          </p>
          <a
            href={PHONE_TEL}
            className="inline-block bg-w-dark text-w-cream hover:bg-w-red font-bold uppercase tracking-widest text-sm px-10 py-4 transition-colors"
          >
            Call the Shop · {PHONE}
          </a>
        </div>
      </div>
    </div>
  )
}
