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
  ChevronDown,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES } from "@/data/categories";

const ANNOUNCEMENTS = [
  "Free Insured Shipping • Lifetime Exchange • Making Charges from 8%",
  "BIS 916 HUID Hallmarked Gold • IGI & GIA Certified Natural Diamonds",
  "Customise Premium Jewellery As Per Your Choice • 3D CAD Preview in 24 Hrs",
];

const MEGA_MENUS: Record<string, { title: string; links: { label: string; href: string }[] }> = {
  "/collections": {
    title: "All 8 Fine Jewellery Worlds",
    links: CATEGORIES.map((c) => ({ label: c.title, href: `/collections/${c.slug}` })),
  },
  "/diamonds": {
    title: "Real Diamond Jewellery",
    links: [
      { label: "Diamond Solitaire Rings", href: "/collections/real-diamond-jewellery?sub=Rings" },
      { label: "Diamond Earrings & Drops", href: "/collections/real-diamond-jewellery?sub=Earrings" },
      { label: "Diamond Necklaces & Chokers", href: "/collections/real-diamond-jewellery?sub=Necklaces" },
      { label: "Diamond Mangalsutra", href: "/collections/real-diamond-jewellery?sub=Mangalsutra" },
      { label: "Diamond 4Cs Guide", href: "/diamond-guide" },
    ],
  },
  "/gold": {
    title: "22K & 18K Gold Collections",
    links: [
      { label: "22K Plain Gold Jewellery", href: "/collections/plain-gold-jewellery" },
      { label: "18K Rose Gold Jewellery", href: "/collections/rose-gold-jewellery" },
      { label: "C.Z. Gold Jewellery", href: "/collections/cz-jewellery" },
      { label: "SwarnaVriddhi Gold Scheme", href: "/gold-savings-scheme" },
    ],
  },
  "/silver-articles": {
    title: "Silver Articles & 925 Sterling",
    links: [
      { label: "999 Silver Pooja Thalis & Idols", href: "/collections/silver-articles" },
      { label: "925 Sterling Silver Jewellery", href: "/collections/sterling-925-silver" },
      { label: "Bridal Payal, Kada & Ornaments", href: "/collections/silver-ornaments" },
      { label: "Silver Coins & Gift Articles", href: "/collections/silver-articles?sub=Coins" },
    ],
  },
};

export function Header() {
  const { theme, toggleTheme, lang, toggleLang, cart, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [annIdx, setAnnIdx] = useState(0);
  const [activeMega, setActiveMega] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    const timer = setInterval(() => setAnnIdx((i) => (i + 1) % ANNOUNCEMENTS.length), 4500);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(timer);
    };
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { href: "/collections", label: lang === "hi" ? "संग्रह" : "COLLECTIONS", hasMega: true },
    { href: "/customise", label: lang === "hi" ? "कस्टम" : "CUSTOMISE", hasMega: false },
    { href: "/diamonds", label: lang === "hi" ? "हीरे" : "DIAMONDS", hasMega: true },
    { href: "/gold", label: lang === "hi" ? "सोना" : "GOLD", hasMega: true },
    { href: "/silver-articles", label: lang === "hi" ? "चांदी" : "SILVER ARTICLES", hasMega: true },
    { href: "/gemstones", label: lang === "hi" ? "रत्न" : "GEMSTONES", hasMega: false },
    { href: "/heritage", label: lang === "hi" ? "विरासत" : "HERITAGE", hasMega: false },
  ];

  return (
    <>
      <header
        onMouseLeave={() => setActiveMega(null)}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#11171F]/95 backdrop-blur-md shadow-[0_6px_30px_rgba(0,0,0,0.45)] border-b border-[#D4B483]/25"
            : "bg-gradient-to-b from-[#11171F]/95 via-[#11171F]/75 to-transparent"
        }`}
      >
        {/* Top Rotating Announcement Bar */}
        <div className="bg-[#11171F] border-b border-[#D4B483]/20 text-[11px] sm:text-xs py-1.5 px-4 text-center text-[#F0D9A8] tracking-wide">
          <span>{ANNOUNCEMENTS[annIdx]}</span>
        </div>

        {/* Main Navigation Bar */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Mobile Menu Toggle (< 1100px) */}
          <button
            onClick={() => setMobileOpen(true)}
            className="min-[1100px]:hidden p-2 text-[#F5EFE6] hover:text-[#D4B483]"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Brand Logo (56-60px with soft gold glow) */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-14 h-14 sm:w-[58px] sm:h-[58px] rounded-full overflow-hidden border border-[#D4B483]/70 shadow-[0_0_24px_rgba(212,180,131,0.38)] group-hover:border-[#F0D9A8] transition">
              <Image
                src="/images/sv-logo.jpg"
                alt="S. V. Jewellers Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="hidden sm:block whitespace-nowrap">
              <span className="block font-heading text-base sm:text-lg tracking-[0.2em] gold-gradient-text font-semibold">
                S. V. JEWELLERS
              </span>
              <span className="block text-[10px] tracking-[0.16em] text-[#A9B1BD] uppercase">
                Bespoke Luxury • India
              </span>
            </div>
          </Link>

          {/* Desktop Nav (>= 1100px, single line, whitespace-nowrap) */}
          <nav className="hidden min-[1100px]:flex items-center gap-5 xl:gap-6 text-[13px] uppercase tracking-[0.11em] text-[#F5EFE6]">
            {navLinks.map((link) => (
              <div
                key={link.href}
                onMouseEnter={() => setActiveMega(link.hasMega ? link.href : null)}
                className="relative"
              >
                <Link
                  href={link.href}
                  className="whitespace-nowrap inline-flex items-center gap-1 hover:text-[#F0D9A8] transition py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4B483] hover:after:w-full after:transition-all"
                >
                  {link.label}
                  {link.hasMega && <ChevronDown className="w-3 h-3 opacity-70" />}
                </Link>
              </div>
            ))}
          </nav>

          {/* Utility Icons */}
          <div className="flex items-center gap-1 sm:gap-2 text-[#F5EFE6] shrink-0">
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

        {/* Desktop Mega Menu Dropdown */}
        {activeMega && MEGA_MENUS[activeMega] && (
          <div className="hidden min-[1100px]:block bg-[#11171F]/98 border-t border-b border-[#D4B483]/30 shadow-2xl">
            <div className="max-w-5xl mx-auto px-6 py-6">
              <p className="font-heading text-xs uppercase tracking-[0.22em] text-[#D4B483] mb-3">
                {MEGA_MENUS[activeMega].title}
              </p>
              <div className="grid grid-cols-3 gap-3">
                {MEGA_MENUS[activeMega].links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setActiveMega(null)}
                    className="px-3.5 py-2.5 rounded-xl bg-[#1B2430]/70 border border-[#D4B483]/20 hover:border-[#F0D9A8] text-xs text-[#F5EFE6] hover:text-[#F0D9A8] transition"
                  >
                    {item.label} →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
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
                window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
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
                  href={`/search?q=${encodeURIComponent(tag)}`}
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

      {/* Full-Screen Navy Mobile Drawer (< 1100px) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[80] bg-[#11171F] text-[#F5EFE6] p-6 flex flex-col justify-between overflow-y-auto min-[1100px]:hidden">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#D4B483]/25">
              <div className="flex items-center gap-3">
                <Image src="/images/sv-logo.jpg" alt="SV" width={44} height={44} className="rounded-full border border-[#D4B483]" />
                <span className="font-heading tracking-[0.2em] gold-gradient-text font-semibold">
                  S. V. JEWELLERS
                </span>
              </div>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2 text-[#F5EFE6]">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-3.5 text-sm uppercase tracking-wider">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 border-b border-[#D4B483]/15 hover:text-[#F0D9A8]"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/order-tracking" onClick={() => setMobileOpen(false)} className="py-2 text-[#F0D9A8]">
                Track Custom Order
              </Link>
              <Link href="/quiz" onClick={() => setMobileOpen(false)} className="py-2 text-[#F0D9A8]">
                AI Jewellery Finder
              </Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="py-2 text-[#A9B1BD]">
                Showroom & Contact
              </Link>
            </nav>
          </div>
          <div className="pt-6 border-t border-[#D4B483]/20 flex items-center justify-between">
            <button
              onClick={toggleLang}
              className="px-4 py-2 rounded-lg border border-[#D4B483]/30 text-xs"
            >
              {lang === "en" ? "हिन्दी में देखें" : "View in English"}
            </button>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-lg border border-[#D4B483]/30 text-xs"
            >
              {theme === "navy" ? "Ivory Mode" : "Navy Mode"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
