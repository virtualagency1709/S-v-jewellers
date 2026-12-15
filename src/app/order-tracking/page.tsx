"use client";

import { useState } from "react";
import { Search, PackageCheck } from "lucide-react";
import { CustomOrderRequest } from "@/lib/types";
import { formatINR } from "@/lib/pricing";

const STAGES = ["RECEIVED", "DESIGN_APPROVED", "IN_MAKING", "QUALITY_CHECK", "SHIPPED"] as const;

export default function OrderTrackingPage() {
  const [code, setCode] = useState("SVQ-2026-1042");
  const [result, setResult] = useState<CustomOrderRequest | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/custom-orders?quotation=${encodeURIComponent(code)}`);
    const data = await res.json();
    setResult(data.order || null);
    setSearched(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div className="text-center">
        <PackageCheck className="w-10 h-10 text-[#D4B483] mx-auto mb-2" />
        <h1 className="font-heading text-3xl gold-gradient-text">Order & Quotation Tracking</h1>
        <p className="text-xs text-[#A9B1BD] mt-1">Enter your Quotation ID (e.g. SVQ-2026-1042) to view live crafting stage.</p>
      </div>

      <form onSubmit={handleSearch} className="glass-card rounded-2xl p-5 flex gap-3">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="SVQ-2026-XXXX"
          className="flex-1 px-4 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/35 text-xs text-[#F5EFE6]"
        />
        <button type="submit" className="px-6 py-2.5 rounded-xl btn-gold-shimmer text-xs flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5" /> Track
        </button>
      </form>

      {searched && !result && (
        <div className="glass-card rounded-2xl p-6 text-center text-xs text-[#A9B1BD]">
          No order found for <strong>{code}</strong>. Please verify your quotation number or contact 079 2676 5091.
        </div>
      )}

      {result && (
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap justify-between gap-3 text-xs">
            <span>Quotation: <strong className="text-[#F0D9A8]">{result.quotationNumber}</strong></span>
            <span>Design: <strong>{result.jewelleryType}</strong></span>
            <span>Budget: <strong className="text-[#F0D9A8]">{formatINR(result.budgetInr)}</strong></span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {STAGES.map((s, idx) => {
              const cur = STAGES.indexOf((result.status as (typeof STAGES)[number]) || "RECEIVED");
              return (
                <div
                  key={s}
                  className={`p-3 rounded-xl border text-center text-[11px] ${
                    idx <= cur ? "bg-[#D4B483]/20 border-[#F0D9A8] text-[#F0D9A8] font-semibold" : "border-[#D4B483]/15 text-[#A9B1BD]"
                  }`}
                >
                  {s.replace("_", " ")}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
