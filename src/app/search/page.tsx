"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

function SearchContent() {
  const sp = useSearchParams();
  const [query, setQuery] = useState(sp.get("q") || "");

  const results = PRODUCTS.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.subCategory.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="max-w-2xl mx-auto text-center space-y-4">
        <h1 className="font-heading text-3xl gold-gradient-text">Search S. V. Jewellers</h1>
        <div className="relative">
          <Search className="w-4 h-4 text-[#D4B483] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rings, 22K haram, 925 silver, ruby, payal..."
            className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#11171F] border border-[#D4B483]/40 text-xs sm:text-sm text-[#F5EFE6] focus:outline-none focus:border-[#F0D9A8]"
          />
        </div>
        <p className="text-xs text-[#A9B1BD]">{results.length} matching pieces found</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {results.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-xs text-[#A9B1BD]">Searching vault...</div>}>
      <SearchContent />
    </Suspense>
  );
}
