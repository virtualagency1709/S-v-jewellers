"use client";

import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Gift } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { calculateProductPrice, formatINR } from "@/lib/pricing";

export default function CartPage() {
  const { cart, rates, updateCartQty, removeFromCart } = useStore();
  const [giftWrap, setGiftWrap] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + calculateProductPrice(item.product, rates).totalPrice * item.quantity,
    0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-heading text-3xl gold-gradient-text mb-6">Your Royal Shopping Bag</h1>

      {cart.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center">
          <ShoppingBag className="w-12 h-12 text-[#D4B483] mx-auto mb-3" />
          <p className="font-heading text-xl">Your bag is currently empty</p>
          <p className="text-xs text-[#A9B1BD] mt-2">
            Explore our certified diamond, 22K gold, and 925 silver collections.
          </p>
          <Link href="/shop" className="mt-6 inline-block px-7 py-3 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => {
              const p = calculateProductPrice(item.product, rates);
              return (
                <div key={`${item.product.id}-${item.selectedSize}`} className="glass-card rounded-2xl p-4 flex gap-4 items-center">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#11171F]">
                    <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${item.product.slug}`} className="font-heading text-sm sm:text-base hover:text-[#F0D9A8] line-clamp-1">
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-[#A9B1BD] mt-0.5">
                      {item.product.purity} • {item.product.weightGrams}g {item.selectedSize ? `• Size ${item.selectedSize}` : ""}
                    </p>
                    <p className="text-sm font-semibold text-[#F0D9A8] mt-1">{formatINR(p.totalPrice)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateCartQty(item.product.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-lg border border-[#D4B483]/30 flex items-center justify-center"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQty(item.product.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-lg border border-[#D4B483]/30 flex items-center justify-center"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    aria-label="Remove item"
                    className="p-2 text-[#A9B1BD] hover:text-rose-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-4">
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-heading text-lg text-[#F0D9A8]">Order Summary</h2>
              <label className="flex items-center gap-2 text-xs cursor-pointer p-3 rounded-xl bg-[#11171F]/60 border border-[#D4B483]/20">
                <input type="checkbox" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} className="accent-[#D4B483]" />
                <Gift className="w-4 h-4 text-[#D4B483]" />
                <span>Complimentary Velvet Gift Box</span>
              </label>
              <div className="flex justify-between text-xs">
                <span className="text-[#A9B1BD]">Insured Shipping</span>
                <span className="text-emerald-400">FREE</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#D4B483]/20 font-heading text-lg">
                <span>Total (Incl. GST)</span>
                <span className="gold-gradient-text font-bold">{formatINR(total)}</span>
              </div>
              <Link
                href="/checkout"
                className="w-full py-3.5 rounded-xl btn-gold-shimmer text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
