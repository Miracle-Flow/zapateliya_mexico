import { ADDRESS, HOURS, PHONE, PHONE_TEL, MAPS_URL } from "@/lib/constants"

export const metadata = { title: "About" }

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-w-cream paper-grain pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-w-red uppercase tracking-[0.35em] text-xs mb-3 font-semibold">
          Nuestra Historia
        </p>
        <h1 className="font-display text-w-dark font-bold text-5xl md:text-6xl mb-8">About Us</h1>
        <div className="w-14 h-[3px] bg-w-red mb-12" />

        <div className="space-y-8 text-w-dark/75 leading-relaxed text-lg">
          <p>
            Zapatería México is a family-run botería in the heart of Jackson Heights,
            Queens. Step inside and you&apos;ll find walls of western boots floor to
            ceiling, tejanas stacked by the dozen, hand-tooled belts, embroidered
            shirts, and Mexican crafts — the real thing, hecho en México.
          </p>
          <p>
            We fit our customers the old way: in person, with someone who knows
            leather. Whether you need working boots that last, exotic-skin botas
            for a special night, or a tejana shaped to your head, we&apos;ll get
            you right.
          </p>
          <p className="text-w-dark font-display italic text-2xl border-l-[3px] border-w-red pl-6">
            &ldquo;Hecho en México. Worn in New York.&rdquo;
          </p>
          <p>
            In 2025, Vogue México y Latinoamérica chose our shop as the backdrop
            for an editorial shoot — no set dressing needed. What you see in
            those pages is what you see any day of the week on Roosevelt Avenue.
          </p>
        </div>

        {/* Store info */}
        <div className="mt-16 photo-frame p-8 md:p-10">
          <h2 className="font-display text-w-dark text-2xl mb-6">Find Us</h2>
          <div className="grid sm:grid-cols-3 gap-6 text-w-dark/70 text-sm">
            <div>
              <p className="text-w-red uppercase tracking-widest text-xs mb-2 font-semibold">Address</p>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-w-red transition-colors">
                {ADDRESS}
              </a>
            </div>
            <div>
              <p className="text-w-red uppercase tracking-widest text-xs mb-2 font-semibold">Hours</p>
              <p>{HOURS}</p>
            </div>
            <div>
              <p className="text-w-red uppercase tracking-widest text-xs mb-2 font-semibold">Phone</p>
              <a href={PHONE_TEL} className="hover:text-w-red transition-colors">{PHONE}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
