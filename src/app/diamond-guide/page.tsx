import { FiligreeDivider } from "@/components/FiligreeDivider";

export default function DiamondGuidePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="text-center">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">IGI & GIA Standards</span>
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text mt-2">The 4Cs Diamond Guide</h1>
        <FiligreeDivider showStars />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { title: "1. Cut (Brilliance)", desc: "Ideal & Excellent cut proportions maximize light return and rainbow fire in every S. V. Jewellers solitaire." },
          { title: "2. Color (D–F Colorless)", desc: "Our signature diamond line features EF colourless grades for icy-white brilliance against 18K gold." },
          { title: "3. Clarity (VVS–VS)", desc: "Microscopically clean VVS1–VVS2 diamonds certified independently by IGI & GIA laboratories." },
          { title: "4. Carat & Certification", desc: "Every diamond above 0.15ct includes a laser-inscribed certificate and 100% lifetime upgrade value." },
        ].map((c) => (
          <div key={c.title} className="glass-card rounded-2xl p-6">
            <h2 className="font-heading text-lg text-[#F0D9A8] mb-2">{c.title}</h2>
            <p className="text-xs sm:text-sm text-[#A9B1BD] leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
