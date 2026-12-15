"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  RefreshCw,
  ShieldCheck,
  Award,
  Truck,
  Repeat,
  Gem,
  Star,
  PencilRuler,
  Box,
  CheckCircle2,
  Play,
  Instagram,
  Gift,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/pricing";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { FiligreeDivider } from "@/components/FiligreeDivider";
import { SparkleCanvas } from "@/components/SparkleCanvas";

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1800&q=85",
    eyebrow: "Royal Bespoke Atelier • Est. India",
  },
  {
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1800&q=85",
    eyebrow: "22K BIS 916 Hallmarked Heritage Gold",
  },
  {
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1800&q=85",
    eyebrow: "IGI Certified VVS-EF Natural Diamonds",
  },
];

const TESTIMONIALS = [
  {
    name: "Ananya & Rohan Mehta",
    city: "Mumbai",
    rating: 5,
    quote:
      "We shared a rough pencil sketch of my grandmother's choker and S. V. Jewellers sent a 3D CAD render within 24 hours. The final 22K bridal piece left everyone speechless.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Dr. Kavita Sharma",
    city: "Jaipur",
    rating: 5,
    quote:
      "Transparent live gold-rate pricing with zero hidden charges! My IGI-certified solitaire ring arrived with insured delivery and a gorgeous velvet keepsake box.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Vikramaditya Singhania",
    city: "New Delhi",
    rating: 5,
    quote:
      "Ordered a 999 pure silver pooja thali and a Ceylon Neelam ring. The craftsmanship, HUID verification, and WhatsApp concierge updates were truly 5-star.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
  },
];

export default function HomePage() {
  const { t, lang, rates, refreshRates, showToast } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<"featured" | "new" | "bestseller">("featured");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [couponRevealed, setCouponRevealed] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setSlideIdx((s) => (s + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(id);
  }, []);

  const tabbedProducts =
    activeTab === "featured"
      ? PRODUCTS.filter((p) => p.isFeatured).slice(0, 8)
      : activeTab === "new"
      ? PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8)
      : PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes("@")) return;
    setCouponRevealed(true);
    showToast("Welcome to the Royal Inner Circle! Use code SVROYAL1500.");
    setNewsletterEmail("");
  };

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[82vh] sm:min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#11171F]">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === slideIdx ? "opacity-55" : "opacity-0"
            }`}
          >
            <Image src={slide.image} alt={slide.eyebrow} fill className="object-cover scale-105" priority={idx === 0} />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#11171F]/80 via-[#1B2430]/55 to-[#1B2430]" />
        <SparkleCanvas />

        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center py-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#11171F]/70 border border-[#D4B483]/45 text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#F0D9A8] mb-6">
              <span>★★★★★</span>
              <span>{HERO_SLIDES[slideIdx].eyebrow}</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-semibold leading-tight gold-gradient-text drop-shadow-lg">
              {t.tagline}
            </h1>

            <p className="mt-5 font-script italic text-lg sm:text-2xl text-[#F5EFE6]/90 max-w-3xl mx-auto">
              {t.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/shop"
                className="w-full sm:w-auto px-8 py-4 rounded-full btn-gold-shimmer text-xs sm:text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-2"
              >
                {t.shopCollection} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/custom-order"
                className="w-full sm:w-auto px-8 py-4 rounded-full btn-outline-gold text-xs sm:text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> {t.designYourOwn}
              </Link>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2">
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
          </motion.div>
        </div>
      </section>

      {/* 2. LIVE GOLD & SILVER RATE BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-10 relative z-30">
        <div className="glass-card rounded-2xl p-4 sm:p-6 shadow-2xl border border-[#D4B483]/45">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4B483] block">
                  Auto-Updated Every 15 Mins
                </span>
                <h2 className="font-heading text-base sm:text-lg gold-gradient-text font-semibold">
                  {t.liveRatesTitle} (INR ₹)
                </h2>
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

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 flex-1 lg:max-w-4xl">
              {[
                { label: "24K Pure Gold", val: rates.gold24k },
                { label: "22K BIS 916", val: rates.gold22k },
                { label: "18K Diamond/Rose", val: rates.gold18k },
                { label: "Silver 999", val: rates.silver999 },
                { label: "Silver 925", val: rates.silver925 },
              ].map((item) => (
                <div
                  key={item.label}
                  className="px-3 py-2.5 rounded-xl bg-[#11171F]/70 border border-[#D4B483]/20 text-center"
                >
                  <span className="block text-[10px] uppercase tracking-wider text-[#A9B1BD]">
                    {item.label}
                  </span>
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

      {/* 3. SHOP BY CATEGORY (8 CATEGORIES) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-2xl sm:text-4xl font-semibold gold-gradient-text">
            {t.shopByCategory}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#A9B1BD]">{t.categorySubtitle}</p>
          <FiligreeDivider showStars />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group block glass-card glass-card-hover rounded-2xl overflow-hidden h-full"
              >
                <div className="relative h-56 overflow-hidden bg-[#11171F]">
                  <Image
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
                <div className="p-4">
                  <h3 className="font-heading text-base font-semibold group-hover:text-[#F0D9A8] transition">
                    {lang === "hi" ? cat.titleHi : cat.title}
                  </h3>
                  <p className="text-xs text-[#A9B1BD] mt-1 line-clamp-2">{cat.subtitle}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED / NEW ARRIVALS / BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4B483]">
              Handpicked For You
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-semibold gold-gradient-text mt-1">
              {t.featuredTitle}
            </h2>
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
                  activeTab === tab.id
                    ? "btn-gold-shimmer"
                    : "text-[#A9B1BD] hover:text-[#F5EFE6]"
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

        <div className="text-center mt-10">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full btn-outline-gold text-xs uppercase tracking-[0.2em]"
          >
            Explore All 40+ Masterpieces <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5. CUSTOMISE YOUR JEWELLERY (4-STEP BESPOKE BANNER) */}
      <section className="py-16 sm:py-20 bg-[#11171F]/80 border-y border-[#D4B483]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">
              Signature Atelier Service
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-semibold gold-gradient-text mt-2">
              {t.customBannerTitle}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#A9B1BD]">{t.customBannerDesc}</p>
            <FiligreeDivider />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {[
              {
                step: "01",
                icon: PencilRuler,
                title: "Share Your Idea",
                desc: "Upload a reference photo, sketch, or describe your dream metal, purity & gemstone.",
              },
              {
                step: "02",
                icon: Box,
                title: "3D CAD / Sketch Preview",
                desc: "Our master designers send you a photorealistic 3D render & transparent quote.",
              },
              {
                step: "03",
                icon: CheckCircle2,
                title: "Approve & Craft",
                desc: "Once approved, our karigars handcraft your piece with BIS & IGI certification.",
              },
              {
                step: "04",
                icon: Truck,
                title: "Insured Delivery",
                desc: "Tracked door-step insured delivery in our royal velvet keepsake box.",
              },
            ].map((item) => (
              <div key={item.step} className="glass-card rounded-2xl p-6 relative overflow-hidden">
                <span className="font-heading text-4xl font-bold text-[#D4B483]/15 absolute top-4 right-5">
                  {item.step}
                </span>
                <div className="w-11 h-11 rounded-xl bg-[#D4B483]/15 border border-[#D4B483]/35 flex items-center justify-center text-[#F0D9A8] mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading text-base font-semibold">{item.title}</h3>
                <p className="text-xs text-[#A9B1BD] mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/custom-order"
              className="px-8 py-4 rounded-full btn-gold-shimmer text-xs uppercase tracking-[0.2em]"
            >
              Start Custom Order Now
            </Link>
            <Link
              href="/quiz"
              className="px-8 py-4 rounded-full btn-outline-gold text-xs uppercase tracking-[0.2em]"
            >
              Take AI Jewellery Finder Quiz
            </Link>
          </div>
        </div>
      </section>

      {/* 6. SHOP BY OCCASION & BUDGET */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold gold-gradient-text">
              {t.shopByOccasion}
            </h2>
            <p className="text-xs text-[#A9B1BD] mt-1 mb-6">
              Curated pieces for every milestone of Indian celebration
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {[
                { name: "Wedding", sub: "Bridal Harams & Sets" },
                { name: "Engagement", sub: "Solitaire & Couple Bands" },
                { name: "Festive", sub: "Diwali & Dhanteras" },
                { name: "Daily Wear", sub: "Featherlight 18K & 925" },
                { name: "Gifting", sub: "Coins, Idols & Pendants" },
                { name: "Pooja", sub: "999 Silver Thalis" },
              ].map((occ) => (
                <Link
                  key={occ.name}
                  href={`/shop?occasion=${encodeURIComponent(occ.name)}`}
                  className="glass-card glass-card-hover rounded-2xl p-4 block"
                >
                  <span className="font-heading text-sm font-semibold text-[#F0D9A8] block">
                    {occ.name}
                  </span>
                  <span className="text-[11px] text-[#A9B1BD] mt-1 block">{occ.sub}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold gold-gradient-text">
              {t.shopByBudget}
            </h2>
            <p className="text-xs text-[#A9B1BD] mt-1 mb-6">
              Transparent luxury across every price tier
            </p>
            <div className="grid grid-cols-2 gap-3.5">
              {[
                { label: "Under ₹15,000", max: 15000 },
                { label: "₹15,000 – ₹50,000", max: 50000 },
                { label: "₹50,000 – ₹1,50,000", max: 150000 },
                { label: "Royal ₹1,50,000+", max: 9999999 },
              ].map((b) => (
                <Link
                  key={b.label}
                  href={`/shop?maxPrice=${b.max}`}
                  className="glass-card glass-card-hover rounded-2xl p-5 flex items-center justify-between"
                >
                  <span className="font-heading text-xs sm:text-sm font-semibold">{b.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4B483]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE S. V. JEWELLERS */}
      <section className="py-14 bg-[#11171F]/70 border-y border-[#D4B483]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="text-[#F0D9A8] tracking-[0.4em] text-sm mb-2">★ ★ ★ ★ ★</div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold gold-gradient-text">
              {t.whyChooseTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: ShieldCheck, title: "BIS 916 HUID", sub: "100% Hallmarked Gold" },
              { icon: Gem, title: "IGI / GIA Certified", sub: "Conflict-Free Diamonds" },
              { icon: Repeat, title: "Lifetime Exchange", sub: "100% Gold Value" },
              { icon: Award, title: "Transparent Pricing", sub: "Live Rate Breakup" },
              { icon: Truck, title: "Insured Shipping", sub: "Free Pan-India" },
              { icon: Star, title: "5-Star Bespoke", sub: "10,000+ Happy Families" },
            ].map((trust) => (
              <div key={trust.title} className="glass-card rounded-2xl p-4 text-center">
                <trust.icon className="w-7 h-7 text-[#D4B483] mx-auto mb-2.5" />
                <h3 className="font-heading text-xs sm:text-sm font-semibold">{trust.title}</h3>
                <p className="text-[11px] text-[#A9B1BD] mt-1">{trust.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS & 9. INSTAGRAM REELS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold gold-gradient-text">
            {t.testimonialsTitle}
          </h2>
          <FiligreeDivider />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div key={item.name} className="glass-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 text-[#F0D9A8] text-xs mb-3">
                  {"★★★★★".split("").map((s, idx) => (
                    <span key={idx}>{s}</span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#F5EFE6]/90 leading-relaxed italic font-script text-base">
                  “{item.quote}”
                </p>
              </div>
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-[#D4B483]/15">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#D4B483]/50">
                  <Image src={item.avatar} alt={item.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-heading text-xs font-semibold">{item.name}</p>
                  <p className="text-[11px] text-[#A9B1BD]">{item.city} • Verified Buyer</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Feed + Video Reels */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading text-xl sm:text-2xl gold-gradient-text flex items-center gap-2">
              <Instagram className="w-5 h-5 text-[#D4B483]" /> {t.instagramTitle}
            </h3>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#D4B483] hover:text-[#F0D9A8]"
            >
              Follow @svjewellers.in →
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
                label: "Solitaire Unboxing",
                reel: true,
              },
              {
                img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
                label: "22K Bridal Haram",
                reel: false,
              },
              {
                img: "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
                label: "999 Silver Craft",
                reel: true,
              },
              {
                img: "https://images.unsplash.com/photo-1583937443566-6fe1a1c6e400?auto=format&fit=crop&w=600&q=80",
                label: "Natural Burmese Ruby",
                reel: false,
              },
            ].map((post) => (
              <div key={post.label} className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#D4B483]/25">
                <Image
                  src={post.img}
                  alt={post.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11171F]/80 via-transparent to-transparent" />
                {post.reel && (
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#11171F]/80 border border-[#D4B483]/50 flex items-center justify-center text-[#F0D9A8]">
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </div>
                )}
                <span className="absolute bottom-3 left-3 text-xs font-medium text-[#F5EFE6]">
                  {post.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER WITH WELCOME COUPON */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="glass-card rounded-3xl p-8 sm:p-12 text-center border border-[#D4B483]/45 relative overflow-hidden">
          <Gift className="w-9 h-9 text-[#D4B483] mx-auto mb-3" />
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold gold-gradient-text">
            {t.newsletterTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#A9B1BD] max-w-xl mx-auto mt-2">
            {t.newsletterDesc}
          </p>

          <form onSubmit={handleNewsletter} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3.5 rounded-full bg-[#11171F] border border-[#D4B483]/35 text-xs sm:text-sm text-[#F5EFE6] focus:outline-none focus:border-[#F0D9A8]"
            />
            <button type="submit" className="px-7 py-3.5 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
              {t.subscribe}
            </button>
          </form>

          {couponRevealed && (
            <div className="mt-4 inline-block px-5 py-2 rounded-full bg-[#D4B483]/15 border border-[#F0D9A8] text-xs text-[#F0D9A8]">
              Welcome Privilege Code: <strong className="tracking-widest">SVROYAL1500</strong> (₹1,500 Off)
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
