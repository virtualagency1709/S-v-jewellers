import { FiligreeDivider } from "@/components/FiligreeDivider";

export default function CareGuidePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="text-center">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">Education & Care</span>
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text mt-2">
          Diamond 4Cs & Jewellery Care Guide
        </h1>
        <FiligreeDivider />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            title: "Cut — The Soul of Brilliance",
            desc: "Determines how light reflects through the diamond. S. V. Jewellers selects only Excellent & Ideal cut natural diamonds for maximum fire.",
          },
          {
            title: "Color — Pure Icy Radiance (D–F)",
            desc: "Graded from D (colorless) to Z. Our solitaire & bridal lines feature VVS-EF grades for crisp, colourless sparkle.",
          },
          {
            title: "Clarity — Flawless Heritage",
            desc: "Every diamond is IGI/GIA certified to verify natural inclusions under 10x magnification.",
          },
          {
            title: "Carat & Care Rituals",
            desc: "Store gold, rose gold, and 925 silver in separate anti-tarnish velvet pouches. Avoid direct perfume or chlorine contact.",
          },
        ].map((card) => (
          <div key={card.title} className="glass-card rounded-2xl p-6">
            <h2 className="font-heading text-lg text-[#F0D9A8] mb-2">{card.title}</h2>
            <p className="text-xs sm:text-sm text-[#A9B1BD] leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
