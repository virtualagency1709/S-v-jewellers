"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Heart,
  ShoppingBag,
  MessageCircle,
  Sparkles,
  Truck,
  RotateCw,
  Ruler,
  Star,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { calculateProductPrice, formatINR } from "@/lib/pricing";
import { ProductCard } from "@/components/ProductCard";

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const { rates, lang, addToCart, toggleWishlist, isInWishlist, recordView, showToast } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const [activeImg, setActiveImg] = useState(0);
  const [rotate360, setRotate360] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product.sizes?.[0]);
  const [pincode, setPincode] = useState("");
  const [pincodeMsg, setPincodeMsg] = useState<string | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    recordView(product);
  }, [product, recordView]);

  const price = calculateProductPrice(product, rates);
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode)) {
      setPincodeMsg("Please enter a valid 6-digit Indian pincode.");
      return;
    }
    setPincodeMsg(`Free Insured Delivery available to ${pincode} in ${product.deliveryDays}–${product.deliveryDays + 2} days.`);
  };

  const whatsappUrl = `https://wa.me/919820000000?text=${encodeURIComponent(
    `Namaste S. V. Jewellers! I'd like to enquire about ${product.name} (SKU: ${product.sku}), currently ${formatINR(price.totalPrice)}.`
  )}`;

  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.sku,
    brand: { "@type": "Brand", name: "S. V. Jewellers" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: price.totalPrice,
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="text-xs text-[#A9B1BD] mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-[#F0D9A8]">Home</Link>
        <span>/</span>
        <Link href={`/shop?category=${product.category}`} className="hover:text-[#F0D9A8]">
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-[#F0D9A8]">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden glass-card border-[#D4B483]/40 group">
            <Image
              src={product.images[activeImg] || product.images[0]}
              alt={product.name}
              fill
              className={`object-cover transition-transform duration-700 group-hover:scale-110 ${
                rotate360 ? "animate-spin" : ""
              }`}
            />
            <button
              onClick={() => setRotate360((v) => !v)}
              className="absolute bottom-4 right-4 px-3.5 py-2 rounded-full bg-[#11171F]/85 border border-[#D4B483]/45 text-xs text-[#F0D9A8] flex items-center gap-1.5"
            >
              <RotateCw className="w-3.5 h-3.5" /> {rotate360 ? "Stop 360°" : "360° View"}
            </button>
          </div>
          <div className="flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                  activeImg === i ? "border-[#F0D9A8]" : "border-[#D4B483]/20 opacity-70"
                }`}
              >
                <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info + Auto Price Calculator */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.22em] text-[#D4B483]">
                {product.categoryLabel} • SKU: {product.sku}
              </span>
              <span className="flex items-center gap-1 text-xs text-[#F0D9A8]">
                <Star className="w-3.5 h-3.5 fill-[#D4B483] text-[#D4B483]" /> {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>
            <h1 className="font-heading text-2xl sm:text-4xl font-semibold gold-gradient-text mt-2">
              {lang === "hi" ? product.nameHi : product.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#A9B1BD] mt-3 leading-relaxed">
              {lang === "hi" ? product.descriptionHi : product.description}
            </p>
          </div>

          {/* Transparent Auto Price Calculator */}
          <div className="glass-card rounded-2xl p-5 border-[#D4B483]/40">
            <div className="flex items-center justify-between mb-3">
              <span className="font-heading text-sm text-[#F0D9A8] uppercase tracking-wider">
                Live Transparent Price Breakup
              </span>
              <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> {product.certification}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              {product.weightGrams > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#A9B1BD]">
                    {product.purity} Metal ({product.weightGrams}g × {formatINR(price.appliedRatePerGram)}/g)
                  </span>
                  <span>{formatINR(price.metalValue)}</span>
                </div>
              )}
              {price.makingCharges > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#A9B1BD]">
                    Artisan Making Charges ({product.makingChargeType === "PERCENTAGE" ? `${product.makingChargeValue}%` : "Craftsmanship"})
                  </span>
                  <span>{formatINR(price.makingCharges)}</span>
                </div>
              )}
              {price.stoneCharges > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#A9B1BD]">{product.stoneType || "Diamond / Gemstone"}</span>
                  <span>{formatINR(price.stoneCharges)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#A9B1BD]">GST (3% Govt. of India)</span>
                <span>{formatINR(price.gstAmount)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#D4B483]/25 items-baseline">
                <span className="font-heading text-base font-semibold">Final Price</span>
                <span className="font-heading text-2xl font-bold gold-gradient-text">
                  {formatINR(price.totalPrice)}
                </span>
              </div>
            </div>
          </div>

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#A9B1BD]">Select Size:</span>
                <button
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-xs text-[#D4B483] flex items-center gap-1 hover:underline"
                >
                  <Ruler className="w-3.5 h-3.5" /> Indian Ring / Bangle Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 rounded-xl text-xs border transition ${
                      selectedSize === s
                        ? "bg-[#D4B483] text-[#11171F] border-[#F0D9A8] font-semibold"
                        : "border-[#D4B483]/30 hover:border-[#D4B483]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => addToCart(product, { selectedSize })}
              className="py-3.5 rounded-xl btn-gold-shimmer text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" /> Add to Bag
            </button>
            <button
              onClick={() => {
                addToCart(product, { selectedSize });
                router.push("/checkout");
              }}
              className="py-3.5 rounded-xl btn-outline-gold text-xs uppercase tracking-wider"
            >
              Buy Now
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <button
              onClick={() => toggleWishlist(product)}
              className="py-2.5 rounded-xl glass-card flex items-center justify-center gap-1.5 hover:border-[#F0D9A8]"
            >
              <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? "fill-[#D4B483] text-[#D4B483]" : ""}`} />
              Wishlist
            </button>
            <Link
              href={`/custom-order?ref=${encodeURIComponent(product.name)}`}
              className="py-2.5 rounded-xl glass-card flex items-center justify-center gap-1.5 text-[#F0D9A8] hover:border-[#F0D9A8]"
            >
              <Sparkles className="w-4 h-4" /> Customise
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="py-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>

          {/* Pincode Check */}
          <form onSubmit={checkPincode} className="glass-card rounded-2xl p-4 space-y-2">
            <label className="text-xs text-[#A9B1BD] flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#D4B483]" /> Check Insured Delivery Availability
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit Indian Pincode (e.g. 400001)"
                className="flex-1 px-3 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              />
              <button type="submit" className="px-4 py-2 rounded-xl btn-outline-gold text-xs">
                Check
              </button>
            </div>
            {pincodeMsg && <p className="text-xs text-emerald-400">{pincodeMsg}</p>}
          </form>
        </div>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-[80] bg-black/75 flex items-center justify-center p-4">
          <div className="glass-card rounded-2xl max-w-md w-full p-6">
            <h3 className="font-heading text-lg gold-gradient-text mb-3">Indian Ring & Bangle Size Guide</h3>
            <p className="text-xs text-[#A9B1BD] mb-4">
              Wrap a strip of paper snugly around your finger/wrist, mark the overlap, and measure in mm.
            </p>
            <div className="text-xs space-y-1.5 border border-[#D4B483]/20 rounded-xl p-3 bg-[#11171F]/70">
              <div className="flex justify-between"><span>Size 10</span><span>50.0 mm circumference</span></div>
              <div className="flex justify-between"><span>Size 12</span><span>51.9 mm circumference</span></div>
              <div className="flex justify-between"><span>Size 14</span><span>54.4 mm circumference</span></div>
              <div className="flex justify-between"><span>Size 16</span><span>56.5 mm circumference</span></div>
              <div className="flex justify-between"><span>Bangle 2.4 / 2.6 / 2.8</span><span>57mm / 60mm / 63mm inner dia</span></div>
            </div>
            <button
              onClick={() => {
                setSizeGuideOpen(false);
                showToast("Need help measuring? Message us on WhatsApp!");
              }}
              className="mt-4 w-full py-2.5 rounded-xl btn-gold-shimmer text-xs"
            >
              Close Guide
            </button>
          </div>
        </div>
      )}

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-heading text-2xl gold-gradient-text mb-6">You May Also Cherish</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
