import Image from "next/image";
import Link from "next/link";
import { FiligreeDivider } from "@/components/FiligreeDivider";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="text-center">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">Our Heritage</span>
        <h1 className="font-heading text-3xl sm:text-5xl gold-gradient-text mt-2">
          The House of S. V. Jewellers
        </h1>
        <FiligreeDivider showStars />
      </div>

      <div className="glass-card rounded-3xl p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-56 h-56 rounded-full overflow-hidden border-2 border-[#D4B483]/70 shadow-[0_0_50px_rgba(212,180,131,0.25)]">
            <Image src="/images/sv-logo.jpg" alt="S. V. Jewellers Crest" fill className="object-cover" />
          </div>
        </div>
        <div className="md:col-span-7 space-y-4 text-sm text-[#A9B1BD] leading-relaxed">
          <h2 className="font-heading text-2xl text-[#F0D9A8]">The Meaning Behind Our 5-Star Crest</h2>
          <p>
            The intertwined <strong className="text-[#F5EFE6]">SV</strong> monogram encircled by ornate Indian filigree
            represents the timeless union of <em className="text-[#D4B483]">Shilpa</em> (craftsmanship) and{" "}
            <em className="text-[#D4B483]">Vishwas</em> (trust).
          </p>
          <p>
            Crown-topped by <strong className="text-[#F0D9A8]">five stars</strong>, our emblem pledges five unbreakable
            promises: Certified Purity, Transparent Live Pricing, Bespoke Customisation, Ethical Sourcing, and
            Lifetime Exchange.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link href="/custom-order" className="px-6 py-3 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
              Design Your Heirloom
            </Link>
            <Link href="/contact" className="px-6 py-3 rounded-full btn-outline-gold text-xs uppercase tracking-wider">
              Visit Showroom
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
