"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-heading text-3xl gold-gradient-text mb-6">Your Saved Wishlist</h1>
      {wishlist.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center">
          <Heart className="w-12 h-12 text-[#D4B483] mx-auto mb-3" />
          <p className="font-heading text-xl">No pieces saved yet</p>
          <p className="text-xs text-[#A9B1BD] mt-2">Tap the heart icon on any design to save it here.</p>
          <Link href="/shop" className="mt-6 inline-block px-7 py-3 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
            Browse Jewellery
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {wishlist.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
