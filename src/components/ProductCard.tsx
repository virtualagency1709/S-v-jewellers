"use client";

import Link from "next/link";
import { SafeImage } from "@/components/SafeImage";
import { Heart, Eye, ShoppingBag, GitCompare, ShieldCheck, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { useStore } from "@/context/StoreContext";
import { calculateProductPrice, formatINR } from "@/lib/pricing";

export function ProductCard({ product }: { product: Product }) {
  const {
    rates,
    lang,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setQuickViewProduct,
    toggleCompare,
    compareList,
  } = useStore();

  const price = calculateProductPrice(product, rates);
  const wished = isInWishlist(product.id);
  const compared = compareList.some((p) => p.id === product.id);
  const displayName = lang === "hi" ? product.nameHi : product.name;

  return (
    <div className="group glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col">
      {/* Image Box */}
      <div className="relative aspect-square overflow-hidden bg-[#11171F]">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <SafeImage
            src={product.images[0]}
            alt={displayName}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {product.isNewArrival && (
            <span className="px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-[#D4B483] text-[#11171F]">
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-[#11171F]/85 text-[#F0D9A8] border border-[#D4B483]/40">
              Bestseller
            </span>
          )}
        </div>

        {/* Action Pills */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={() => toggleWishlist(product)}
            aria-label="Toggle Wishlist"
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition ${
              wished
                ? "bg-[#D4B483] text-[#11171F] border-[#F0D9A8]"
                : "bg-[#11171F]/70 text-[#F5EFE6] border-[#D4B483]/30 hover:border-[#D4B483]"
            }`}
          >
            <Heart className={`w-4 h-4 ${wished ? "fill-current" : ""}`} />
          </button>
          <button
            onClick={() => setQuickViewProduct(product)}
            aria-label="Quick View"
            className="w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md bg-[#11171F]/70 text-[#F5EFE6] border border-[#D4B483]/30 hover:border-[#D4B483] transition opacity-0 group-hover:opacity-100"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => toggleCompare(product)}
            aria-label="Compare"
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition opacity-0 group-hover:opacity-100 ${
              compared
                ? "bg-[#D4B483] text-[#11171F] border-[#F0D9A8]"
                : "bg-[#11171F]/70 text-[#F5EFE6] border-[#D4B483]/30 hover:border-[#D4B483]"
            }`}
          >
            <GitCompare className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add Overlay */}
        <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={() => addToCart(product)}
            className="w-full py-2.5 rounded-xl btn-gold-shimmer text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            {lang === "hi" ? "कार्ट में जोड़ें" : "Add to Bag"}
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#A9B1BD] mb-1">
            <span className="uppercase tracking-wider">{product.categoryLabel}</span>
            <span className="flex items-center gap-1 text-[#F0D9A8]">
              <Star className="w-3 h-3 fill-[#D4B483] text-[#D4B483]" />
              {product.rating.toFixed(1)}
            </span>
          </div>
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-heading text-sm sm:text-base font-medium line-clamp-2 min-h-[2.5rem] leading-snug hover:text-[#D4B483] transition">
              {displayName}
            </h3>
          </Link>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-[#A9B1BD]">
            {product.purity !== "NONE" && (
              <span className="px-2 py-0.5 rounded bg-[#D4B483]/10 text-[#D4B483] border border-[#D4B483]/20">
                {product.purity}
              </span>
            )}
            {product.weightGrams > 0 && <span>{product.weightGrams}g</span>}
            <span className="flex items-center gap-1 text-emerald-400/90">
              <ShieldCheck className="w-3 h-3" />
              {product.certification.split("+")[0].trim()}
            </span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-[#D4B483]/15 flex items-baseline justify-between">
          <div>
            <span className="text-base sm:text-lg font-semibold gold-gradient-text">
              {formatINR(price.totalPrice)}
            </span>
            <span className="block text-[10px] text-[#A9B1BD]">Incl. 3% GST</span>
          </div>
          <Link
            href={`/custom-order?ref=${encodeURIComponent(product.name)}`}
            className="text-[11px] text-[#D4B483] hover:text-[#F0D9A8] underline underline-offset-4"
          >
            Customise
          </Link>
        </div>
      </div>
    </div>
  );
}
