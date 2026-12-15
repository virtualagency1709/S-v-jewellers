import Image from "next/image";
import Link from "next/link";
import { FiligreeDivider } from "@/components/FiligreeDivider";

const TIMELINE = [
  { year: "1998", title: "Foundation of Craft", desc: "Started as a boutique goldsmith atelier dedicated to hand-chiseled 22K heritage ornaments." },
  { year: "2008", title: "BIS Hallmarking & Diamonds", desc: "Pioneered 100% BIS 916 HUID purity and IGI-certified VVS-EF diamond bridal collections." },
  { year: "2018", title: "Vastrapur Flagship Showroom", desc: "Opened our luxury showroom at Vaibhav Tower, Vastrapur, Ahmedabad." },
  { year: "2026", title: "Bespoke Digital Atelier", desc: "Launched 3D CAD customisation, live bullion rate pricing, and pan-India insured delivery." },
];

export default function HeritagePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="text-center">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">Our Heritage</span>
        <h1 className="font-heading text-3xl sm:text-5xl gold-gradient-text mt-2">
          The House of S. V. Jewellers
        </h1>
        <FiligreeDivider showStars />
      </div>

      <div className="glass-card rounded-3xl p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-56 h-56 rounded-full overflow-hidden border-2 border-[#D4B483]/70 shadow-[0_0_50px_rgba(212,180,131,0.28)]">
            <Image src="/images/sv-logo.jpg" alt="S. V. Jewellers Emblem" fill className="object-cover" />
          </div>
        </div>
        <div className="md:col-span-7 space-y-4 text-sm text-[#A9B1BD] leading-relaxed">
          <h2 className="font-heading text-2xl text-[#F0D9A8]">The SV Crest & 5-Star Promise</h2>
          <p>
            Our intertwined <strong className="text-[#F5EFE6]">SV</strong> monogram encircled by ornate filigree
            represents <em className="text-[#D4B483]">Shilpa</em> (master craftsmanship) and{" "}
            <em className="text-[#D4B483]">Vishwas</em> (trust). The five stars above our crest symbolize Certified
            Purity, Transparent Live Pricing, Bespoke Customisation, Ethical Sourcing, and Lifetime Exchange.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link href="/customise" className="px-6 py-3 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
              Customise Your Jewellery
            </Link>
            <Link href="/contact" className="px-6 py-3 rounded-full btn-outline-gold text-xs uppercase tracking-wider">
              Visit Ahmedabad Showroom
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TIMELINE.map((t) => (
          <div key={t.year} className="glass-card rounded-2xl p-5">
            <span className="font-heading text-2xl gold-gradient-text font-bold">{t.year}</span>
            <h3 className="font-heading text-sm text-[#F0D9A8] mt-1">{t.title}</h3>
            <p className="text-xs text-[#A9B1BD] mt-2 leading-relaxed">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
