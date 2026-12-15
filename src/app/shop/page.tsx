"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { SlidersHorizontal, LayoutGrid, List, X, GitCompare } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { useStore } from "@/context/StoreContext";
import { calculateProductPrice, formatINR } from "@/lib/pricing";
import { ProductCard } from "@/components/ProductCard";
import { FiligreeDivider } from "@/components/FiligreeDivider";

function ShopContent() {
  const searchParams = useSearchParams();
  const { rates, compareList, toggleCompare } = useStore();

  const initialCat = searchParams.get("category") || "all";
  const initialOcc = searchParams.get("occasion") || "all";
  const initialQ = searchParams.get("q") || "";
  const initialMax = Number(searchParams.get("maxPrice") || 500000);

  const [category, setCategory] = useState(initialCat);
  const [metal, setMetal] = useState("all");
  const [purity, setPurity] = useState("all");
  const [occasion, setOccasion] = useState(initialOcc);
  const [gender, setGender] = useState("all");
  const [maxPrice, setMaxPrice] = useState(initialMax);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [search, setSearch] = useState(initialQ);
  const [sort, setSort] = useState("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (metal !== "all" && p.metal !== metal) return false;
      if (purity !== "all" && p.purity !== purity) return false;
      if (occasion !== "all" && p.occasion !== occasion) return false;
      if (gender !== "all" && p.gender !== gender) return false;
      if (inStockOnly && !p.inStock) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !p.name.toLowerCase().includes(q) &&
          !p.description.toLowerCase().includes(q) &&
          !p.categoryLabel.toLowerCase().includes(q)
        )
          return false;
      }
      const total = calculateProductPrice(p, rates).totalPrice;
      if (total > maxPrice) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      const pa = calculateProductPrice(a, rates).totalPrice;
      const pb = calculateProductPrice(b, rates).totalPrice;
      if (sort === "price-asc") return pa - pb;
      if (sort === "price-desc") return pb - pa;
      if (sort === "rating") return b.rating - a.rating;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [category, metal, purity, occasion, gender, maxPrice, inStockOnly, search, sort, rates]);

  const resetFilters = () => {
    setCategory("all");
    setMetal("all");
    setPurity("all");
    setOccasion("all");
    setGender("all");
    setMaxPrice(500000);
    setInStockOnly(false);
    setSearch("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">
          S. V. Jewellers Vault
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-semibold gold-gradient-text mt-1">
          Fine Jewellery Collection
        </h1>
        <FiligreeDivider />
      </div>

      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setFiltersOpen((v) => !v)}
            className="lg:hidden px-4 py-2 rounded-xl btn-outline-gold text-xs flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
          <span className="text-xs text-[#A9B1BD]">
            Showing <strong className="text-[#F0D9A8]">{filtered.length}</strong> masterpieces
          </span>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by keyword..."
            className="px-3.5 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6] focus:outline-none focus:border-[#D4B483]"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
          <div className="hidden sm:flex border border-[#D4B483]/30 rounded-xl overflow-hidden">
            <button
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`p-2 ${viewMode === "grid" ? "bg-[#D4B483] text-[#11171F]" : "text-[#A9B1BD]"}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`p-2 ${viewMode === "list" ? "bg-[#D4B483] text-[#11171F]" : "text-[#A9B1BD]"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Compare Strip */}
      {compareList.length > 0 && (
        <div className="glass-card rounded-2xl p-4 mb-6 flex flex-wrap items-center justify-between gap-4 border-[#F0D9A8]/50">
          <div className="flex items-center gap-2 text-xs">
            <GitCompare className="w-4 h-4 text-[#D4B483]" />
            <span>Compare ({compareList.length}/3):</span>
            {compareList.map((p) => (
              <span key={p.id} className="px-3 py-1 rounded-full bg-[#11171F] border border-[#D4B483]/30 flex items-center gap-1.5">
                {p.name} ({formatINR(calculateProductPrice(p, rates).totalPrice)})
                <button onClick={() => toggleCompare(p)} aria-label="Remove compare">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Filters */}
        <aside className={`lg:col-span-3 space-y-5 ${filtersOpen ? "block" : "hidden lg:block"}`}>
          <div className="glass-card rounded-2xl p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-sm uppercase tracking-wider text-[#F0D9A8]">Filters</h2>
              <button onClick={resetFilters} className="text-xs text-[#A9B1BD] hover:text-[#F0D9A8]">
                Reset All
              </button>
            </div>

            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1.5">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/25 text-xs text-[#F5EFE6]"
              >
                <option value="all">All 8 Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1.5">Metal</label>
              <select
                value={metal}
                onChange={(e) => setMetal(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/25 text-xs text-[#F5EFE6]"
              >
                <option value="all">All Metals</option>
                <option value="GOLD">Yellow Gold</option>
                <option value="ROSE_GOLD">Rose Gold</option>
                <option value="SILVER">Pure / 925 Silver</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1.5">Purity</label>
              <select
                value={purity}
                onChange={(e) => setPurity(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/25 text-xs text-[#F5EFE6]"
              >
                <option value="all">All Purities</option>
                <option value="22K">22K BIS 916</option>
                <option value="18K">18K BIS 750</option>
                <option value="999">999 Pure Silver</option>
                <option value="925">925 Sterling Silver</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1.5">Occasion</label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/25 text-xs text-[#F5EFE6]"
              >
                <option value="all">All Occasions</option>
                {["Wedding", "Engagement", "Festive", "Daily Wear", "Gifting", "Pooja"].map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1.5">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/25 text-xs text-[#F5EFE6]"
              >
                <option value="all">All</option>
                <option value="Women">Women</option>
                <option value="Men">Men</option>
                <option value="Unisex">Unisex</option>
                <option value="Kids">Kids</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#A9B1BD]">Max Budget</span>
                <span className="text-[#F0D9A8] font-medium">{formatINR(maxPrice)}</span>
              </div>
              <input
                type="range"
                min={5000}
                max={500000}
                step={5000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#D4B483]"
              />
            </div>

            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-[#D4B483]"
              />
              In Stock Ready to Ship Only
            </label>

            <div className="pt-3 border-t border-[#D4B483]/20 text-xs">
              <p className="text-[#A9B1BD] mb-2">Looking for something unique?</p>
              <Link href="/custom-order" className="text-[#F0D9A8] underline underline-offset-4">
                Request a Custom Design →
              </Link>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center">
              <p className="font-heading text-lg text-[#F0D9A8]">No matching jewellery found</p>
              <p className="text-xs text-[#A9B1BD] mt-2">
                Try relaxing your filters or request a custom piece crafted to your exact specification.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button onClick={resetFilters} className="px-5 py-2.5 rounded-full btn-outline-gold text-xs">
                  Reset Filters
                </button>
                <Link href="/custom-order" className="px-5 py-2.5 rounded-full btn-gold-shimmer text-xs">
                  Customise Design
                </Link>
              </div>
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                  : "grid grid-cols-1 gap-4"
              }
            >
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-20 text-center text-sm text-[#A9B1BD]">Loading S. V. Jewellers Vault...</div>}>
      <ShopContent />
    </Suspense>
  );
}
