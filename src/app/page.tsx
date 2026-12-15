"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Clock,
  Gem,
  Gift,
  PencilRuler,
  Box,
  CheckCircle2,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/pricing";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { HERO_SLIDES, PROMO_BANNERS } from "@/data/banners";
import { ProductCard } from "@/components/ProductCard";
import { FiligreeDivider } from "@/components/FiligreeDivider";
import { SparkleCanvas } from "@/components/SparkleCanvas";
import { SafeImage } from "@/components/SafeImage";
import { WelcomePopup } from "@/components/WelcomePopup";

export default function HomePage() {
  const { t, lang, rates, refreshRates, showToast } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeTab, setActiveTab] = useState<"featured" | "new" | "bestseller">("featured");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [couponRevealed, setCouponRevealed] = useState(false);
  const [countdown, setCountdown] = useState({ hrs: 14, mins: 36, secs: 42 });
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setSlideIdx((s) => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(id);
  }, [paused]);

  useEffect(() => {
    const tId = setInterval(() => {
      setCountdown((c) => {
        if (c.secs > 0) return { ...c, secs: c.secs - 1 };
        if (c.mins > 0) return { ...c, mins: c.mins - 1, secs: 59 };
        return { hrs: c.hrs > 0 ? c.hrs - 1 : 23, mins: 59, secs: 59 };
      });
    }, 1000);
    return () => clearInterval(tId);
  }, []);

  const tabbedProducts =
    activeTab === "featured"
      ? PRODUCTS.filter((p) => p.isFeatured).slice(0, 8)
      : activeTab === "new"
      ? PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8)
      : PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes("@")) return;
    setCouponRevealed(true);
    showToast("Welcome to the Royal Inner Circle! Use code SVROYAL1500.");
    setNewsletterEmail("");
  };

  return (
    <div className="overflow-x-hidden">
      <WelcomePopup />

      {/* 1. 2-COLUMN HERO SECTION */}
      <section className="relative min-h-[calc(100vh-110px)] flex items-center bg-[#11171F] overflow-hidden py-8 sm:py-12">
        <div className="absolute inset-0 bg-gradient-to-br from-[#11171F] via-[#1B2430]/95 to-[#11171F]" />
        <SparkleCanvas />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* RIGHT ON DESKTOP, FIRST ON MOBILE (60vh) */}
          <div
            className="lg:col-span-6 order-1 lg:order-2 relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = touchStartX.current - e.changedTouches[0].clientX;
              if (diff > 40) setSlideIdx((s) => (s + 1) % HERO_SLIDES.length);
              if (diff < -40) setSlideIdx((s) => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
              touchStartX.current = null;
            }}
          >
            {/* Thin Gold Frame with Ornate Corners */}
            <div className="relative h-[60vh] lg:h-[540px] rounded-3xl p-2 border border-[#D4B483]/60 bg-[#1B2430]/50 shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#11171F]">
                {HERO_SLIDES.map((slide, idx) => (
                  <div
                    key={slide.image}
                    className={`absolute inset-0 transition-all duration-1000 ${
                      idx === slideIdx ? "opacity-100 scale-105" : "opacity-0 scale-100 pointer-events-none"
                    }`}
                  >
                    <SafeImage
                      src={slide.image}
                      alt={slide.title}
                      fill
                      priority={idx === 0}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#11171F]/80 via-transparent to-transparent" />
                  </div>
                ))}

                {/* Floating Glass Card with Slide Product Name + View */}
                <div className="absolute bottom-4 inset-x-4 glass-card rounded-2xl p-4 flex items-center justify-between gap-3 border-[#F0D9A8]/45">
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4B483] block">
                      {HERO_SLIDES[slideIdx].category}
                    </span>
                    <p className="font-heading text-sm sm:text-base text-[#F5EFE6] truncate">
                      {HERO_SLIDES[slideIdx].title}
                    </p>
                  </div>
                  <Link
                    href={HERO_SLIDES[slideIdx].href}
                    className="px-4 py-2 rounded-full btn-gold-shimmer text-xs shrink-0"
                  >
                    View →
                  </Link>
                </div>

                {/* Carousel Arrows */}
                <button
                  onClick={() => setSlideIdx((s) => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="Previous slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#11171F]/75 border border-[#D4B483]/45 text-[#F0D9A8] flex items-center justify-center hover:bg-[#D4B483] hover:text-[#11171F] transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setSlideIdx((s) => (s + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#11171F]/75 border border-[#D4B483]/45 text-[#F0D9A8] flex items-center justify-center hover:bg-[#D4B483] hover:text-[#11171F] transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Carousel Dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlideIdx(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === slideIdx ? "w-8 bg-[#D4B483]" : "w-2 bg-[#D4B483]/35"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* LEFT ON DESKTOP, SECOND ON MOBILE */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 order-2 lg:order-1 space-y-5 bg-gradient-to-r from-[#11171F]/80 via-[#11171F]/40 to-transparent p-2 sm:p-4 rounded-3xl"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#1B2430] border border-[#D4B483]/45 text-[11px] uppercase tracking-[0.26em] text-[#F0D9A8]">
              BESPOKE LUXURY • INDIA
            </span>

            <h1 className="font-heading text-3xl sm:text-5xl xl:text-[54px] font-semibold leading-[1.15] gold-gradient-text">
              {t.tagline}
            </h1>

            <div className="space-y-1 text-sm sm:text-base text-[#F5EFE6]/90">
              <p>Handcrafted Real Diamonds, 22K BIS Gold, 18K Rose Gold, 925 Silver & Precious Gemstones.</p>
              <p className="text-xs sm:text-sm text-[#D4B483]">
                अपनी पसंद के अनुसार शुद्ध सोने, असली हीरे और 925 चांदी के शाही आभूषण बनवाएं।
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
              <Link
                href="/collections"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full btn-gold-shimmer text-xs sm:text-sm uppercase tracking-[0.18em] flex items-center justify-center gap-2"
              >
                {t.shopCollection} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/customise"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full btn-outline-gold text-xs sm:text-sm uppercase tracking-[0.18em] flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> {t.designYourOwn}
              </Link>
            </div>

            <p className="pt-2 text-[11px] sm:text-xs text-[#A9B1BD] tracking-wide">
              BIS Hallmarked • Certified Diamonds • Lifetime Exchange • <span className="text-[#F0D9A8]">5★ Rated</span>
            </p>
          </motion.div>
        </div>

        {/* Scroll Down Gold Indicator */}
        <a
          href="#live-rates"
          aria-label="Scroll down"
          className="hidden lg:flex flex-col items-center gap-1 absolute bottom-3 left-1/2 -translate-x-1/2 z-20 text-[10px] uppercase tracking-[0.25em] text-[#D4B483] animate-bounce"
        >
          <span>Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </a>
      </section>

      {/* 2. LIVE GOLD & SILVER RATE TICKER STRIP */}
      <section id="live-rates" className="max-w-7xl mx-auto px-4 sm:px-6 -mt-5 relative z-30">
        <div className="glass-card rounded-2xl p-4 sm:p-5 shadow-2xl border border-[#D4B483]/45">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4B483] block">Live Bullion Desk</span>
                <h2 className="font-heading text-base sm:text-lg gold-gradient-text font-semibold">{t.liveRatesTitle}</h2>
              </div>
              <button
                onClick={() => {
                  refreshRates();
                  showToast("Live bullion rates refreshed");
                }}
                className="lg:hidden p-2 rounded-full border border-[#D4B483]/30 text-[#F0D9A8]"
                aria-label="Refresh rates"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 flex-1 lg:max-w-4xl">
              {[
                { label: "24K Gold", val: rates.gold24k },
                { label: "22K BIS 916", val: rates.gold22k },
                { label: "18K Gold", val: rates.gold18k },
                { label: "Silver 999", val: rates.silver999 },
                { label: "Silver 925", val: rates.silver925 },
              ].map((item) => (
                <div key={item.label} className="px-3 py-2 rounded-xl bg-[#11171F]/75 border border-[#D4B483]/20 text-center">
                  <span className="block text-[10px] uppercase tracking-wider text-[#A9B1BD]">{item.label}</span>
                  <span className="font-heading text-sm sm:text-base font-semibold text-[#F0D9A8]">
                    {formatINR(item.val)}
                    <span className="text-[10px] font-normal text-[#A9B1BD]">{t.perGram}</span>
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                refreshRates();
                showToast("Live bullion rates refreshed");
              }}
              className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#D4B483]/30 hover:border-[#F0D9A8] text-xs text-[#F0D9A8] transition"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY (8 CATEGORIES WITH ITEM COUNTS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-2xl sm:text-4xl font-semibold gold-gradient-text">{t.shopByCategory}</h2>
          <p className="mt-2 text-xs sm:text-sm text-[#A9B1BD]">{t.categorySubtitle}</p>
          <FiligreeDivider showStars />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {CATEGORIES.map((cat, idx) => {
            const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
            return (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
              >
                <Link
                  href={`/collections/${cat.slug}`}
                  className="group block glass-card glass-card-hover rounded-2xl overflow-hidden h-full"
                >
                  <div className="relative h-56 overflow-hidden bg-[#11171F]">
                    <SafeImage
                      src={cat.image}
                      alt={cat.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#11171F] via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider bg-[#11171F]/80 text-[#F0D9A8] border border-[#D4B483]/35">
                      {cat.badge}
                    </span>
                  </div>
                  <div className="p-4 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading text-base font-semibold group-hover:text-[#F0D9A8] transition">
                        {lang === "hi" ? cat.titleHi : cat.title}
                      </h3>
                      <p className="text-xs text-[#A9B1BD] mt-1 line-clamp-2">{cat.subtitle}</p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-[#D4B483]/15 flex items-center justify-between text-xs">
                      <span className="text-[#A9B1BD]">{count} Designs</span>
                      <span className="text-[#D4B483] group-hover:text-[#F0D9A8] font-medium">Explore →</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4B. PROMO: DIAMOND FESTIVAL SPLIT BANNER WITH COUNTDOWN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border-[#D4B483]/45">
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-4">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">Limited Time Privilege</span>
            <h2 className="font-heading text-2xl sm:text-4xl gold-gradient-text">
              Diamond Festival — Flat 20% Off on Making Charges
            </h2>
            <p className="text-xs sm:text-sm text-[#A9B1BD]">
              Celebrate radiance with IGI & GIA certified VVS-EF solitaires, bridal chokers, and everyday studs.
            </p>
            <div className="flex items-center gap-3 text-xs">
              <Clock className="w-4 h-4 text-[#D4B483]" />
              <span className="px-3 py-1.5 rounded-lg bg-[#11171F] border border-[#D4B483]/35 text-[#F0D9A8] font-heading">
                {String(countdown.hrs).padStart(2, "0")}h : {String(countdown.mins).padStart(2, "0")}m :{" "}
                {String(countdown.secs).padStart(2, "0")}s
              </span>
            </div>
            <div className="pt-2">
              <Link href="/collections/real-diamond-jewellery" className="inline-block px-7 py-3 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
                Shop Diamond Festival
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 relative aspect-video lg:aspect-auto min-h-[260px]">
            <SafeImage src={PROMO_BANNERS.diamondFestival} alt="Diamond Festival" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* 5. FEATURED / NEW ARRIVALS / BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4B483]">Handpicked Masterpieces</span>
            <h2 className="font-heading text-2xl sm:text-4xl font-semibold gold-gradient-text mt-1">{t.featuredTitle}</h2>
          </div>

          <div className="flex items-center gap-2 bg-[#11171F]/70 p-1.5 rounded-full border border-[#D4B483]/25 w-fit">
            {[
              { id: "featured", label: "Featured" },
              { id: "new", label: t.newArrivals },
              { id: "bestseller", label: t.bestSellers },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "featured" | "new" | "bestseller")}
                className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider transition ${
                  activeTab === tab.id ? "btn-gold-shimmer" : "text-[#A9B1BD] hover:text-[#F5EFE6]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tabbedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4C. PROMO: FULL-WIDTH BRIDAL COLLECTION BANNER */}
      <section className="relative py-20 overflow-hidden bg-[#11171F] border-y border-[#D4B483]/25">
        <SafeImage src={PROMO_BANNERS.bridalParallax} alt="Bridal Collection" fill className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#11171F] via-[#11171F]/75 to-[#11171F]/60" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#D4B483]">Shubh Vivah Atelier</span>
          <h2 className="font-heading text-3xl sm:text-5xl gold-gradient-text">
            Bridal Collection — Customise Your Wedding Jewellery
          </h2>
          <p className="text-xs sm:text-sm text-[#F5EFE6]/85 max-w-2xl mx-auto">
            From royal 22K temple harams to polki-inspired bridal chokers — work 1-on-1 with our designers.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link href="/customise" className="px-8 py-3.5 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
              Customise Bridal Set
            </Link>
            <Link href="/collections/cz-jewellery" className="px-8 py-3.5 rounded-full btn-outline-gold text-xs uppercase tracking-wider">
              Explore Bridal Sets
            </Link>
          </div>
        </div>
      </section>

      {/* 4D. TWO SIDE-BY-SIDE CARDS: ROSE GOLD EDIT & SILVER POOJA ESSENTIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/collections/rose-gold-jewellery" className="group relative rounded-3xl overflow-hidden aspect-[16/10] border border-[#D4B483]/35">
          <SafeImage src={PROMO_BANNERS.roseGoldEdit} alt="Rose Gold Edit" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11171F] via-[#11171F]/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#F0D9A8]">18K Blush Luxury</span>
            <h3 className="font-heading text-2xl text-[#F5EFE6] mt-1">Rose Gold Edit</h3>
            <span className="text-xs text-[#D4B483] mt-2 inline-block">Shop Now →</span>
          </div>
        </Link>
        <Link href="/collections/silver-articles" className="group relative rounded-3xl overflow-hidden aspect-[16/10] border border-[#D4B483]/35">
          <SafeImage src={PROMO_BANNERS.silverPooja} alt="Silver Pooja Essentials" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11171F] via-[#11171F]/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#F0D9A8]">999 & 925 Pure Silver</span>
            <h3 className="font-heading text-2xl text-[#F5EFE6] mt-1">Silver Pooja Essentials</h3>
            <span className="text-xs text-[#D4B483] mt-2 inline-block">Shop Now →</span>
          </div>
        </Link>
      </section>

      {/* 4E, 4F, 4G. GEMSTONE ASTROLOGY + GOLD SAVINGS + GIFTING */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card rounded-3xl overflow-hidden flex flex-col">
          <div className="relative aspect-video">
            <SafeImage src={PROMO_BANNERS.gemstoneAstrology} alt="Gemstone Astrology" fill className="object-cover" />
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <Gem className="w-5 h-5 text-[#D4B483] mb-2" />
              <h3 className="font-heading text-xl text-[#F0D9A8]">Gemstone Astrology</h3>
              <p className="text-xs text-[#A9B1BD] mt-1">Find your lucky lab-certified Ruby, Emerald, Neelam or Pukhraj.</p>
            </div>
            <Link href="/quiz" className="mt-4 inline-block text-xs text-[#F0D9A8] underline underline-offset-4">
              Find Your Lucky Stone →
            </Link>
          </div>
        </div>

        <div className="glass-card rounded-3xl overflow-hidden flex flex-col">
          <div className="relative aspect-video">
            <SafeImage src={PROMO_BANNERS.goldSavings} alt="Gold Savings Scheme" fill className="object-cover" />
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <Sparkles className="w-5 h-5 text-[#D4B483] mb-2" />
              <h3 className="font-heading text-xl text-[#F0D9A8]">SwarnaVriddhi 11+1 Plan</h3>
              <p className="text-xs text-[#A9B1BD] mt-1">Pay 11 monthly instalments and receive the 12th month 100% free from us.</p>
            </div>
            <Link href="/gold-savings-scheme" className="mt-4 inline-block text-xs text-[#F0D9A8] underline underline-offset-4">
              Calculate Your Plan →
            </Link>
          </div>
        </div>

        <div className="glass-card rounded-3xl overflow-hidden flex flex-col">
          <div className="relative aspect-video">
            <SafeImage src={PROMO_BANNERS.giftingBanner} alt="Luxury Gifting" fill className="object-cover" />
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <Gift className="w-5 h-5 text-[#D4B483] mb-2" />
              <h3 className="font-heading text-xl text-[#F0D9A8]">Luxury Gifting Edit</h3>
              <p className="text-xs text-[#A9B1BD] mt-1">Curated 925 silver & 18K gold gifts in our royal velvet keepsake box.</p>
            </div>
            <div className="mt-4 flex gap-3 text-xs">
              <Link href="/shop?maxPrice=10000" className="px-3 py-1.5 rounded-full btn-outline-gold">Under ₹10,000</Link>
              <Link href="/shop?maxPrice=25000" className="px-3 py-1.5 rounded-full btn-outline-gold">Under ₹25,000</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMISE 4 STEPS */}
      <section className="py-16 bg-[#11171F]/80 border-y border-[#D4B483]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="font-heading text-2xl sm:text-3xl gold-gradient-text">{t.customBannerTitle}</h2>
            <p className="text-xs text-[#A9B1BD] mt-1">{t.customBannerDesc}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { step: "01", icon: PencilRuler, title: "Share Your Idea", desc: "Upload a reference photo or describe your metal & stone." },
              { step: "02", icon: Box, title: "3D CAD Preview", desc: "Receive a photorealistic 3D render & quote within 24 hrs." },
              { step: "03", icon: CheckCircle2, title: "Approve & Craft", desc: "Handcrafted with BIS 916 HUID & IGI certification." },
              { step: "04", icon: Truck, title: "Insured Delivery", desc: "Tracked door-step insured delivery across India." },
            ].map((item) => (
              <div key={item.step} className="glass-card rounded-2xl p-5 relative">
                <span className="font-heading text-3xl text-[#D4B483]/15 absolute top-3 right-4">{item.step}</span>
                <item.icon className="w-6 h-6 text-[#D4B483] mb-3" />
                <h3 className="font-heading text-sm font-semibold">{item.title}</h3>
                <p className="text-xs text-[#A9B1BD] mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="glass-card rounded-3xl p-8 sm:p-10 text-center border border-[#D4B483]/45">
          <Gift className="w-8 h-8 text-[#D4B483] mx-auto mb-2" />
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold gold-gradient-text">{t.newsletterTitle}</h2>
          <p className="text-xs sm:text-sm text-[#A9B1BD] max-w-xl mx-auto mt-2">{t.newsletterDesc}</p>
          <form onSubmit={handleNewsletter} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-full bg-[#11171F] border border-[#D4B483]/35 text-xs text-[#F5EFE6]"
            />
            <button type="submit" className="px-7 py-3 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
              {t.subscribe}
            </button>
          </form>
          {couponRevealed && (
            <div className="mt-4 inline-block px-5 py-2 rounded-full bg-[#D4B483]/15 border border-[#F0D9A8] text-xs text-[#F0D9A8]">
              Code: <strong className="tracking-widest">SVROYAL1500</strong> (₹1,500 Off)
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
