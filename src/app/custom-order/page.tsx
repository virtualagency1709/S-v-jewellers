"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Sparkles, Upload, CheckCircle2, MessageCircle, Search, Clock } from "lucide-react";
import { FiligreeDivider } from "@/components/FiligreeDivider";
import { CustomOrderRequest } from "@/lib/types";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/pricing";

const STAGES = ["RECEIVED", "DESIGN_APPROVED", "IN_MAKING", "QUALITY_CHECK", "SHIPPED"] as const;

function CustomOrderContent() {
  const searchParams = useSearchParams();
  const refDesign = searchParams.get("ref") || "";
  const { showToast } = useStore();

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    jewelleryType: "Ring",
    metal: "22K Yellow Gold",
    purity: "22K",
    stonePreference: "Natural Diamond (IGI)",
    approxWeightGrams: 12,
    budgetInr: 85000,
    size: "14",
    occasion: "Wedding",
    deadline: "",
    description: refDesign ? `Inspired by: ${refDesign}. ` : "",
  });

  const [previews, setPreviews] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [createdQuote, setCreatedQuote] = useState<string | null>(null);

  // Tracker
  const [trackCode, setTrackCode] = useState("SVQ-2026-1042");
  const [trackedOrder, setTrackedOrder] = useState<CustomOrderRequest | null>(null);
  const [trackLoading, setTrackLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/custom-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, referenceImages: previews }),
      });
      const data = await res.json();
      if (data.quotationNumber) {
        setCreatedQuote(data.quotationNumber);
        setTrackCode(data.quotationNumber);
        showToast(`Quotation ${data.quotationNumber} generated!`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackLoading(true);
    try {
      const res = await fetch(`/api/custom-orders?quotation=${encodeURIComponent(trackCode)}`);
      const data = await res.json();
      setTrackedOrder(data.order);
      if (!data.order) showToast("No custom order found with that quotation number.");
    } finally {
      setTrackLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">
          Bespoke Atelier • S. V. Jewellers
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-semibold gold-gradient-text mt-1">
          Customise Your Jewellery
        </h1>
        <p className="text-xs sm:text-sm text-[#A9B1BD] mt-2">
          Share your vision, sketch, or heirloom inspiration. Receive a 3D CAD preview and transparent quotation within 24 hours.
        </p>
        <FiligreeDivider showStars />
      </div>

      {createdQuote ? (
        <div className="glass-card rounded-3xl p-8 text-center max-w-2xl mx-auto my-8 border-[#F0D9A8]/60">
          <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto mb-3" />
          <h2 className="font-heading text-2xl gold-gradient-text">Quotation Request Confirmed!</h2>
          <p className="text-xs text-[#A9B1BD] mt-2">
            Your unique quotation number is:
          </p>
          <div className="mt-3 inline-block px-6 py-2.5 rounded-full bg-[#11171F] border border-[#D4B483] font-heading text-xl text-[#F0D9A8] tracking-widest">
            {createdQuote}
          </div>
          <p className="text-xs text-[#A9B1BD] mt-4">
            Confirmation sent to your Email & WhatsApp. Our master designer has been notified.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={`https://wa.me/919820000000?text=${encodeURIComponent(
                `Namaste S. V. Jewellers! I just submitted Custom Order Quotation ${createdQuote} for a ${form.jewelleryType} in ${form.metal}.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
            <button
              onClick={() => setCreatedQuote(null)}
              className="px-6 py-3 rounded-full btn-outline-gold text-xs"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8 mt-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1">Full Name *</label>
              <input
                required
                value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                placeholder="e.g. Priya Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1">WhatsApp / Mobile *</label>
              <input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98XXX XXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1">Email *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1">Jewellery Type</label>
              <select
                value={form.jewelleryType}
                onChange={(e) => setForm({ ...form, jewelleryType: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              >
                {["Ring", "Necklace / Haram", "Bridal Choker", "Earrings / Jhumka", "Bangle / Kada", "Bracelet", "Mangalsutra", "Silver Article / Idol"].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1">Metal</label>
              <select
                value={form.metal}
                onChange={(e) => setForm({ ...form, metal: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              >
                {["22K Yellow Gold", "18K Yellow Gold", "18K Rose Gold", "18K White Gold", "925 Sterling Silver", "999 Pure Silver"].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1">Stone Preference</label>
              <select
                value={form.stonePreference}
                onChange={(e) => setForm({ ...form, stonePreference: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              >
                {["Natural Diamond (IGI)", "Swiss C.Z.", "No Stone (Plain Metal)", "Ruby (Manik)", "Emerald (Panna)", "Blue Sapphire (Neelam)", "Pearl / Coral"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1">Occasion</label>
              <select
                value={form.occasion}
                onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              >
                {["Wedding", "Engagement", "Anniversary", "Festive", "Daily Wear", "Gifting"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1">Approx. Weight (Grams)</label>
              <input
                type="number"
                min={1}
                value={form.approxWeightGrams}
                onChange={(e) => setForm({ ...form, approxWeightGrams: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1">Target Budget (INR ₹)</label>
              <input
                type="number"
                min={5000}
                step={5000}
                value={form.budgetInr}
                onChange={(e) => setForm({ ...form, budgetInr: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1">Size / Length</label>
              <input
                value={form.size}
                onChange={(e) => setForm({ ...form, size: e.target.value })}
                placeholder="e.g. Ring 14 / 18 inch"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="text-xs text-[#A9B1BD] block mb-1">Required By Date</label>
              <input
                type="date"
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-[#A9B1BD] block mb-1">Design Notes & Engraving Details</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe your dream design, finish (matte/antique/high-polish), engraving, or custom modifications..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
            />
          </div>

          <div>
            <label className="text-xs text-[#A9B1BD] block mb-2">Upload Reference Images / Sketches (up to 4)</label>
            <label className="flex items-center justify-center gap-2 p-6 rounded-2xl border border-dashed border-[#D4B483]/45 bg-[#11171F]/50 cursor-pointer hover:border-[#F0D9A8] transition text-xs text-[#D4B483]">
              <Upload className="w-4 h-4" />
              <span>Click to attach reference photos or sketches</span>
              <input type="file" multiple accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
            {previews.length > 0 && (
              <div className="flex gap-3 mt-3">
                {previews.map((src, i) => (
                  <img key={i} src={src} alt="Reference" className="w-16 h-16 rounded-xl object-cover border border-[#D4B483]/40" />
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 rounded-xl btn-gold-shimmer text-xs sm:text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            {submitting ? "Generating Quotation..." : "Generate Instant Quotation"}
          </button>
        </form>
      )}

      {/* Custom Order Live Status Tracker */}
      <section className="mt-14 glass-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-heading text-xl gold-gradient-text flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#D4B483]" /> Track Your Custom Order
            </h2>
            <p className="text-xs text-[#A9B1BD] mt-1">
              Enter your quotation number (try sample <code className="text-[#F0D9A8]">SVQ-2026-1042</code>)
            </p>
          </div>
          <form onSubmit={handleTrack} className="flex gap-2">
            <input
              value={trackCode}
              onChange={(e) => setTrackCode(e.target.value)}
              placeholder="SVQ-2026-XXXX"
              className="px-3.5 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/35 text-xs text-[#F5EFE6]"
            />
            <button type="submit" className="px-4 py-2 rounded-xl btn-gold-shimmer text-xs flex items-center gap-1">
              <Search className="w-3.5 h-3.5" /> {trackLoading ? "..." : "Track"}
            </button>
          </form>
        </div>

        {trackedOrder && (
          <div className="p-5 rounded-2xl bg-[#11171F]/75 border border-[#D4B483]/25 space-y-5">
            <div className="flex flex-wrap justify-between gap-4 text-xs">
              <div>
                <span className="text-[#A9B1BD]">Quotation: </span>
                <strong className="text-[#F0D9A8]">{trackedOrder.quotationNumber}</strong>
              </div>
              <div>
                <span className="text-[#A9B1BD]">Design: </span>
                <strong>{trackedOrder.jewelleryType} ({trackedOrder.metal})</strong>
              </div>
              <div>
                <span className="text-[#A9B1BD]">Est. Budget: </span>
                <strong className="text-[#F0D9A8]">{formatINR(trackedOrder.budgetInr)}</strong>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {STAGES.map((st, idx) => {
                const currentIdx = STAGES.indexOf((trackedOrder.status as (typeof STAGES)[number]) || "RECEIVED");
                const active = idx <= currentIdx;
                return (
                  <div
                    key={st}
                    className={`p-3 rounded-xl border text-center text-[11px] ${
                      active
                        ? "bg-[#D4B483]/20 border-[#F0D9A8] text-[#F0D9A8] font-semibold"
                        : "border-[#D4B483]/15 text-[#A9B1BD]"
                    }`}
                  >
                    {st.replace("_", " ")}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default function CustomOrderPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm text-[#A9B1BD]">Loading Bespoke Atelier...</div>}>
      <CustomOrderContent />
    </Suspense>
  );
}
