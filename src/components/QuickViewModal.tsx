"use client";

import Image from "next/image";
import Link from "next/link";
import { X, ShoppingBag, MessageCircle, Sparkles, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { calculateProductPrice, formatINR } from "@/lib/pricing";

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, rates, addToCart } = useStore();
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);

  if (!quickViewProduct) return null;

  const price = calculateProductPrice(quickViewProduct, rates);
  const whatsappText = encodeURIComponent(
    `Namaste S. V. Jewellers! I am interested in ${quickViewProduct.name} (SKU: ${quickViewProduct.sku}) priced at ${formatINR(price.totalPrice)}.`
  );

  return (
    <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="glass-card rounded-3xl max-w-3xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 relative shadow-2xl">
        <button
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#11171F]/80 text-[#F5EFE6] flex items-center justify-center border border-[#D4B483]/40 hover:border-[#F0D9A8]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative aspect-square bg-[#11171F]">
          <Image
            src={quickViewProduct.images[0]}
            alt={quickViewProduct.name}
            fill
            className="object-cover"
          />
        </div>

        <div className="p-6 flex flex-col justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4B483]">
              {quickViewProduct.categoryLabel}
            </span>
            <h3 className="font-heading text-xl font-semibold mt-1">{quickViewProduct.name}</h3>
            <p className="text-xs text-[#A9B1BD] mt-2 leading-relaxed">{quickViewProduct.description}</p>

            {/* Transparent Price Breakup */}
            <div className="mt-4 p-3 rounded-xl bg-[#11171F]/70 border border-[#D4B483]/20 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-[#A9B1BD]">Metal ({quickViewProduct.purity} • {quickViewProduct.weightGrams}g)</span>
                <span>{formatINR(price.metalValue)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A9B1BD]">Making Charges</span>
                <span>{formatINR(price.makingCharges)}</span>
              </div>
              {price.stoneCharges > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#A9B1BD]">Diamond / Stone</span>
                  <span>{formatINR(price.stoneCharges)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#A9B1BD]">GST (3%)</span>
                <span>{formatINR(price.gstAmount)}</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-[#D4B483]/20 font-semibold text-sm text-[#F0D9A8]">
                <span>Total Price</span>
                <span>{formatINR(price.totalPrice)}</span>
              </div>
            </div>

            {quickViewProduct.sizes && quickViewProduct.sizes.length > 0 && (
              <div className="mt-4">
                <span className="text-xs text-[#A9B1BD] block mb-1.5">Select Size:</span>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-1 rounded-lg text-xs border transition ${
                        (selectedSize || quickViewProduct.sizes![0]) === sz
                          ? "bg-[#D4B483] text-[#11171F] border-[#F0D9A8] font-semibold"
                          : "border-[#D4B483]/30 hover:border-[#D4B483]"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-5 space-y-2.5">
            <button
              onClick={() => {
                addToCart(quickViewProduct, { selectedSize: selectedSize || quickViewProduct.sizes?.[0] });
                setQuickViewProduct(null);
              }}
              className="w-full py-3 rounded-xl btn-gold-shimmer text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" /> Add to Bag
            </button>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href={`/products/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="py-2.5 rounded-xl btn-outline-gold text-xs text-center flex items-center justify-center gap-1"
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Full Details
              </Link>
              <a
                href={`https://wa.me/919820000000?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs text-center flex items-center justify-center gap-1"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
            <Link
              href={`/custom-order?ref=${encodeURIComponent(quickViewProduct.name)}`}
              onClick={() => setQuickViewProduct(null)}
              className="block text-center text-xs text-[#D4B483] hover:text-[#F0D9A8] pt-1"
            >
              <Sparkles className="w-3 h-3 inline mr-1" />
              Want this customised in another metal or stone?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
