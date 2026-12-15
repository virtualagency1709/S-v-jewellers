"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Sun,
  Moon,
  Languages,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/pricing";

export function Header() {
  const { theme, toggleTheme, lang, toggleLang, rates, cart, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { href: "/shop", label: lang === "hi" ? "संग्रह" : "Collections" },
    { href: "/custom-order", label: lang === "hi" ? "कस्टम डिज़ाइन" : "Customise" },
    { href: "/shop?category=real-diamond-jewellery", label: lang === "hi" ? "हीरे" : "Diamonds" },
    { href: "/shop?category=plain-gold-jewellery", label: lang === "hi" ? "सोना" : "Gold" },
    { href: "/shop?category=silver-articles", label: lang === "hi" ? "चांदी व पूजा" : "Silver Articles" },
    { href: "/shop?category=real-precious-stones", label: lang === "hi" ? "रत्न" : "Gemstones" },
    { href: "/about", label: lang === "hi" ? "हमारे बारे में" : "Heritage" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#11171F]/95 backdrop-blur-md shadow-[0_6px_30px_rgba(0,0,0,0.45)] border-b border-[#D4B483]/25"
            : "bg-gradient-to-b from-[#11171F]/90 via-[#11171F]/55 to-transparent"
        }`}
      >
        {/* Top Live Bullion Rate Ticker */}
        <div className="bg-[#11171F] border-b border-[#D4B483]/20 text-[11px] sm:text-xs py-1.5 overflow-hidden">
          <div className="animate-marquee flex items-center gap-8 text-[#F5EFE6]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 shrink-0 px-4">
                <span className="flex items-center gap-1.5 text-[#F0D9A8] font-medium">
                  <TrendingUp className="w-3.5 h-3.5 text-[#D4B483]" />
                  {lang === "hi" ? "आज के लाइव भाव:" : "TODAY'S LIVE RATES:"}
                </span>
                <span>24K Gold: <strong className="text-[#F0D9A8]">{formatINR(rates.gold24k)}/g</strong></span>
                <span>22K Gold: <strong className="text-[#F0D9A8]">{formatINR(rates.gold22k)}/g</strong></span>
                <span>18K Gold: <strong className="text-[#F0D9A8]">{formatINR(rates.gold18k)}/g</strong></span>
                <span>Silver 999: <strong className="text-[#F0D9A8]">{formatINR(rates.silver999)}/g</strong></span>
                <span>Silver 925: <strong className="text-[#F0D9A8]">{formatINR(rates.silver925)}/g</strong></span>
                <span className="text-[#A9B1BD]">• BIS 916 HUID & IGI Certified • Free Insured Pan-India Delivery</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 text-[#F5EFE6] hover:text-[#D4B483]"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-[#D4B483]/60 shadow-[0_0_18px_rgba(212,180,131,0.25)] group-hover:border-[#F0D9A8] transition">
              <Image
                src="/images/sv-logo.jpg"
                alt="S. V. Jewellers Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <span className="block font-heading text-base sm:text-lg tracking-[0.22em] gold-gradient-text font-semibold">
                S. V. JEWELLERS
              </span>
              <span className="block text-[10px] tracking-[0.18em] text-[#A9B1BD] uppercase">
                Bespoke Luxury • India
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-[0.14em] text-[#F5EFE6]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-[#F0D9A8] transition relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4B483] hover:after:w-full after:transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Utility Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3 text-[#F5EFE6]">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search Jewellery"
              className="p-2 rounded-full hover:bg-[#D4B483]/15 hover:text-[#F0D9A8] transition"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={toggleLang}
              aria-label="Switch Language"
              title="English / हिन्दी"
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs border border-[#D4B483]/30 hover:border-[#D4B483] hover:text-[#F0D9A8] transition"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "HI" : "EN"}</span>
            </button>

            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              title={theme === "navy" ? "Switch to Ivory Light Theme" : "Switch to Navy Dark Theme"}
              className="p-2 rounded-full hover:bg-[#D4B483]/15 hover:text-[#F0D9A8] transition"
            >
              {theme === "navy" ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 rounded-full hover:bg-[#D4B483]/15 hover:text-[#F0D9A8] transition"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#D4B483] text-[#11171F] text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              aria-label="Shopping Bag"
              className="relative p-2 rounded-full hover:bg-[#D4B483]/15 hover:text-[#F0D9A8] transition"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#D4B483] text-[#11171F] text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              aria-label="Account"
              className="p-2 rounded-full hover:bg-[#D4B483]/15 hover:text-[#F0D9A8] transition"
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[70] bg-[#11171F]/90 backdrop-blur-md flex items-start justify-center pt-24 px-4">
          <div className="w-full max-w-2xl glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="font-heading text-lg gold-gradient-text flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4B483]" /> Search S. V. Jewellers
              </span>
              <button onClick={() => setSearchOpen(false)} className="text-[#A9B1BD] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchOpen(false);
                window.location.href = `/shop?q=${encodeURIComponent(searchQuery)}`;
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search solitaire rings, 22K gold haram, 925 silver, ruby..."
                className="flex-1 px-4 py-3 rounded-xl bg-[#11171F] border border-[#D4B483]/35 text-[#F5EFE6] focus:outline-none focus:border-[#F0D9A8]"
              />
              <button type="submit" className="px-6 py-3 rounded-xl btn-gold-shimmer text-sm">
                Search
              </button>
            </form>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#A9B1BD]">
              <span>Popular:</span>
              {["Solitaire", "Mangalsutra", "Rose Gold", "Pooja Thali", "Ruby", "Payal"].map((tag) => (
                <Link
                  key={tag}
                  href={`/shop?q=${encodeURIComponent(tag)}`}
                  onClick={() => setSearchOpen(false)}
                  className="px-3 py-1 rounded-full border border-[#D4B483]/25 hover:border-[#D4B483] hover:text-[#F0D9A8]"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm lg:hidden">
          <div className="w-80 max-w-[85vw] h-full bg-[#11171F] border-r border-[#D4B483]/30 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#D4B483]/20">
                <span className="font-heading tracking-[0.2em] gold-gradient-text font-semibold">
                  S. V. JEWELLERS
                </span>
                <button onClick={() => setMobileOpen(false)} className="text-[#F5EFE6]">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-4 text-sm uppercase tracking-wider text-[#F5EFE6]">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 border-b border-[#D4B483]/10 hover:text-[#F0D9A8]"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link href="/quiz" onClick={() => setMobileOpen(false)} className="py-1.5 text-[#F0D9A8]">
                  AI Jewellery Finder
                </Link>
                <Link href="/admin" onClick={() => setMobileOpen(false)} className="py-1.5 text-[#A9B1BD]">
                  Admin Dashboard
                </Link>
              </nav>
            </div>
            <div className="pt-4 border-t border-[#D4B483]/20 flex items-center justify-between">
              <button
                onClick={toggleLang}
                className="px-3 py-1.5 rounded-lg border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              >
                {lang === "en" ? "हिन्दी में देखें" : "View in English"}
              </button>
              <button
                onClick={toggleTheme}
                className="px-3 py-1.5 rounded-lg border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              >
                {theme === "navy" ? "Ivory Mode" : "Navy Mode"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
