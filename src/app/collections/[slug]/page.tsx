"use client";

import { use, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { calculateProductPrice, formatINR } from "@/lib/pricing";
import { ProductCard } from "@/components/ProductCard";
import { SafeImage } from "@/components/SafeImage";

export default function CollectionSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const searchParams = useSearchParams();
  const initialSub = searchParams.get("sub") || "All";
  const { rates, lang } = useStore();

  const category = CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];
  const [subCat, setSubCat] = useState(initialSub);
  const [occasion, setOccasion] = useState("All");
  const [purity, setPurity] = useState("All");
  const [maxPrice, setMaxPrice] = useState(500000);
  const [sort, setSort] = useState("featured");

  const items = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (p.category !== category.slug) return false;
      if (subCat !== "All" && p.subCategory !== subCat) return false;
      if (occasion !== "All" && p.occasion !== occasion) return false;
      if (purity !== "All" && p.purity !== purity) return false;
      if (calculateProductPrice(p, rates).totalPrice > maxPrice) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      const pa = calculateProductPrice(a, rates).totalPrice;
      const pb = calculateProductPrice(b, rates).totalPrice;
      if (sort === "price-asc") return pa - pb;
      if (sort === "price-desc") return pb - pa;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [category.slug, subCat, occasion, purity, maxPrice, sort, rates]);

  return (
    <div>
      {/* Category Banner */}
      <section className="relative h-64 sm:h-80 overflow-hidden bg-[#11171F] border-b border-[#D4B483]/25">
        <SafeImage src={category.image} alt={category.title} fill className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#11171F] via-[#11171F]/65 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 h-full flex flex-col justify-end pb-8">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#D4B483]">{category.badge}</span>
          <h1 className="font-heading text-3xl sm:text-5xl gold-gradient-text mt-1">
            {lang === "hi" ? category.titleHi : category.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#A9B1BD] mt-2 max-w-2xl">{category.subtitle}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        {/* Sub-category Chips */}
        <div className="flex flex-wrap gap-2">
          {["All", ...category.subCategories].map((sub) => (
            <button
              key={sub}
              onClick={() => setSubCat(sub)}
              className={`px-4 py-1.5 rounded-full text-xs transition ${
                subCat === sub ? "btn-gold-shimmer" : "glass-card text-[#A9B1BD] hover:text-[#F5EFE6]"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Filters Row */}
        <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className="px-3 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/25">
              <option value="All">All Occasions</option>
              {["Wedding", "Engagement", "Festive", "Daily Wear", "Gifting", "Pooja"].map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
            <select value={purity} onChange={(e) => setPurity(e.target.value)} className="px-3 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/25">
              <option value="All">All Purities</option>
              {["22K", "18K", "999", "925"].map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <div className="flex items-center gap-2">
              <span className="text-[#A9B1BD]">Max: {formatINR(maxPrice)}</span>
              <input type="range" min={5000} max={500000} step={5000} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="accent-[#D4B483]" />
            </div>
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-3 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/25">
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
