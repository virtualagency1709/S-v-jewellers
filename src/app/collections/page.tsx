"use client";

import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { SafeImage } from "@/components/SafeImage";
import { FiligreeDivider } from "@/components/FiligreeDivider";

export default function CollectionsIndexPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">S. V. Jewellers</span>
        <h1 className="font-heading text-3xl sm:text-5xl gold-gradient-text mt-2">All Jewellery Collections</h1>
        <p className="text-xs sm:text-sm text-[#A9B1BD] mt-2">
          Explore our 8 curated worlds of Diamonds, 22K Gold, Rose Gold, C.Z., 925 Silver & Certified Precious Stones.
        </p>
        <FiligreeDivider showStars />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {CATEGORIES.map((cat) => {
          const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
          return (
            <Link
              key={cat.slug}
              href={`/collections/${cat.slug}`}
              className="group glass-card glass-card-hover rounded-3xl overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 relative aspect-square sm:aspect-auto min-h-[210px]">
                <SafeImage src={cat.image} alt={cat.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#D4B483]">{cat.badge}</span>
                  <h2 className="font-heading text-xl text-[#F5EFE6] group-hover:text-[#F0D9A8] mt-1">{cat.title}</h2>
                  <p className="text-xs text-[#A9B1BD] mt-2">{cat.subtitle}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {cat.subCategories.map((sub) => (
                      <span key={sub} className="px-2.5 py-0.5 rounded-full bg-[#11171F] border border-[#D4B483]/20 text-[10px] text-[#A9B1BD]">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-[#D4B483]/15 flex items-center justify-between text-xs">
                  <span className="text-[#A9B1BD]">{count} Designs</span>
                  <span className="text-[#F0D9A8] font-medium">Explore Collection →</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
