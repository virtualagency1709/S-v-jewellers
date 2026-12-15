"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { CartItem, MetalRates, Product } from "@/lib/types";
import { DEFAULT_RATES } from "@/lib/pricing";
import { DICTIONARY, Lang } from "@/lib/i18n";

type Theme = "navy" | "ivory";

interface StoreContextValue {
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  toggleLang: () => void;
  t: (typeof DICTIONARY)[Lang];
  rates: MetalRates;
  refreshRates: () => Promise<void>;
  cart: CartItem[];
  addToCart: (product: Product, options?: { quantity?: number; selectedSize?: string; giftWrap?: boolean; giftMessage?: string }) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  clearCart: () => void;
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  compareList: Product[];
  toggleCompare: (product: Product) => void;
  recentlyViewed: Product[];
  recordView: (product: Product) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("navy");
  const [lang, setLang] = useState<Lang>("en");
  const [rates, setRates] = useState<MetalRates>(DEFAULT_RATES);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const refreshRates = useCallback(async () => {
    try {
      const res = await fetch("/api/rates", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data?.gold24k) setRates(data);
      }
    } catch {
      // keep existing rates on offline/fallback
    }
  }, []);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("sv_theme") as Theme | null;
      const savedLang = localStorage.getItem("sv_lang") as Lang | null;
      const savedCart = localStorage.getItem("sv_cart");
      const savedWish = localStorage.getItem("sv_wishlist");
      const savedRecent = localStorage.getItem("sv_recent");

      if (savedTheme === "ivory" || savedTheme === "navy") {
        setTheme(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
      } else {
        document.documentElement.setAttribute("data-theme", "navy");
      }
      if (savedLang === "en" || savedLang === "hi") setLang(savedLang);
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWish) setWishlist(JSON.parse(savedWish));
      if (savedRecent) setRecentlyViewed(JSON.parse(savedRecent));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
    refreshRates();
    const timer = setInterval(refreshRates, 15 * 60 * 1000); // auto-refresh every 15 mins
    return () => clearInterval(timer);
  }, [refreshRates]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("sv_cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("sv_wishlist", JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("sv_recent", JSON.stringify(recentlyViewed));
  }, [recentlyViewed, hydrated]);

  const toggleTheme = () => {
    const next: Theme = theme === "navy" ? "ivory" : "navy";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sv_theme", next);
  };

  const toggleLang = () => {
    const next: Lang = lang === "en" ? "hi" : "en";
    setLang(next);
    localStorage.setItem("sv_lang", next);
  };

  const addToCart = (
    product: Product,
    options?: { quantity?: number; selectedSize?: string; giftWrap?: boolean; giftMessage?: string }
  ) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === options?.selectedSize
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + (options?.quantity || 1),
          giftWrap: options?.giftWrap ?? updated[idx].giftWrap,
          giftMessage: options?.giftMessage ?? updated[idx].giftMessage,
        };
        return updated;
      }
      return [
        ...prev,
        {
          product,
          quantity: options?.quantity || 1,
          selectedSize: options?.selectedSize || product.sizes?.[0],
          giftWrap: options?.giftWrap || false,
          giftMessage: options?.giftMessage || "",
        },
      ];
    });
    showToast(`${product.name} added to your royal bag`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        showToast(`${product.name} removed from wishlist`);
        return prev.filter((p) => p.id !== product.id);
      }
      showToast(`${product.name} saved to wishlist`);
      return [product, ...prev];
    });
  };

  const isInWishlist = (productId: string) => wishlist.some((p) => p.id === productId);

  const toggleCompare = (product: Product) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      if (prev.length >= 3) {
        showToast("Compare up to 3 jewellery pieces at a time");
        return prev;
      }
      showToast(`${product.name} added to compare`);
      return [...prev, product];
    });
  };

  const recordView = useCallback((product: Product) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  }, []);

  return (
    <StoreContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        toggleLang,
        t: DICTIONARY[lang],
        rates,
        refreshRates,
        cart,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        wishlist,
        toggleWishlist,
        isInWishlist,
        compareList,
        toggleCompare,
        recentlyViewed,
        recordView,
        quickViewProduct,
        setQuickViewProduct,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
