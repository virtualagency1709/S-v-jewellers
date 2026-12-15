"use client";

import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { SafeImage } from "@/components/SafeImage";
import { CategorySlug } from "@/lib/types";

interface Props {
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  categories: CategorySlug[];
  promoTitle: string;
  promoDesc: string;
  promoHref: string;
}

export function CategoryLanding({ eyebrow, title, subtitle, heroImage, categories, promoTitle, promoDesc, promoHref }: Props) {
  const featured = PRODUCTS.filter((p) => categories.includes(p.category)).slice(0, 8);

  return (
    <div>
      <section className="relative h-72 sm:h-96 overflow-hidden bg-[#11171F] border-b border-[#D4B483]/25">
        <SafeImage src={heroImage} alt={title} fill className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#11171F] via-[#11171F]/60 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 h-full flex flex-col justify-center">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">{eyebrow}</span>
          <h1 className="font-heading text-3xl sm:text-5xl gold-gradient-text mt-2">{title}</h1>
          <p className="text-xs sm:text-sm text-[#A9B1BD] mt-2 max-w-2xl">{subtitle}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={`/collections/${categories[0]}`} className="px-6 py-2.5 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
              Explore Full Collection
            </Link>
            <Link href="/customise" className="px-6 py-2.5 rounded-full btn-outline-gold text-xs uppercase tracking-wider">
              Customise Design
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-[#D4B483]/40">
          <div>
            <h2 className="font-heading text-xl text-[#F0D9A8]">{promoTitle}</h2>
            <p className="text-xs text-[#A9B1BD] mt-1">{promoDesc}</p>
          </div>
          <Link href={promoHref} className="px-6 py-2.5 rounded-full btn-gold-shimmer text-xs shrink-0 text-center">
            View Offer →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
