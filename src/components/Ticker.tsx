const ITEMS = [
  "Botas",
  "Sombreros",
  "Cintos",
  "Camisas",
  "Bolsas",
  "Hecho en México",
]

export default function Ticker() {
  // Two copies of the list back-to-back so the loop is seamless
  const row = [...ITEMS, ...ITEMS, ...ITEMS]

  return (
    <div className="bg-w-red text-w-cream overflow-hidden py-3 select-none" aria-hidden>
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <span key={copy} className="inline-flex items-center">
            {row.map((item, i) => (
              <span key={`${copy}-${i}`} className="inline-flex items-center">
                <span className="uppercase tracking-[0.25em] text-xs md:text-sm font-semibold px-6">
                  {item}
                </span>
                <span className="text-w-gold">★</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}
