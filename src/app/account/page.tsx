"use client";

import Link from "next/link";
import { User, Heart, Sparkles, Clock } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export default function AccountPage() {
  const { wishlist, recentlyViewed, cart } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#D4B483]/20 border border-[#D4B483] flex items-center justify-center text-[#F0D9A8]">
            <User className="w-7 h-7" />
          </div>
          <div>
            <h1 className="font-heading text-2xl gold-gradient-text">Royal Patron Account</h1>
            <p className="text-xs text-[#A9B1BD]">
              Bag: {cart.length} items • Wishlist: {wishlist.length} saved
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/customise" className="px-5 py-2.5 rounded-full btn-gold-shimmer text-xs flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Track Custom Order
          </Link>
          <Link href="/collections" className="px-5 py-2.5 rounded-full btn-outline-gold text-xs">
            Browse Collections
          </Link>
        </div>
      </div>

      <section>
        <h2 className="font-heading text-xl text-[#F0D9A8] flex items-center gap-2 mb-4">
          <Heart className="w-5 h-5" /> Saved Wishlist ({wishlist.length})
        </h2>
        {wishlist.length === 0 ? (
          <p className="text-xs text-[#A9B1BD]">No wishlist items yet. Explore our collections to save favourites.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {wishlist.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {recentlyViewed.length > 0 && (
        <section>
          <h2 className="font-heading text-xl text-[#F0D9A8] flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5" /> Recently Viewed
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recentlyViewed.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
