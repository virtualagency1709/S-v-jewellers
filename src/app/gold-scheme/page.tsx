"use client";

import { useState } from "react";
import Link from "next/link";
import { formatINR } from "@/lib/pricing";
import { FiligreeDivider } from "@/components/FiligreeDivider";

export default function GoldSchemePage() {
  const [monthly, setMonthly] = useState(5000);
  const totalPaid = monthly * 11;
  const bonus = monthly; // 12th month 100% bonus by S. V. Jewellers
  const maturity = totalPaid + bonus;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">Monthly Savings Plan</span>
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text mt-2">
          SwarnaVriddhi 11+1 Gold Plan
        </h1>
        <p className="text-xs sm:text-sm text-[#A9B1BD] mt-2">
          Pay 11 monthly instalments and S. V. Jewellers contributes 100% of your 12th instalment as a bonus!
        </p>
        <FiligreeDivider />
      </div>

      <div className="glass-card rounded-3xl p-8 mt-8 space-y-6">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>Monthly Instalment</span>
            <strong className="text-[#F0D9A8]">{formatINR(monthly)} / month</strong>
          </div>
          <input
            type="range"
            min={2000}
            max={50000}
            step={1000}
            value={monthly}
            onChange={(e) => setMonthly(Number(e.target.value))}
            className="w-full accent-[#D4B483]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-2xl bg-[#11171F]/70 border border-[#D4B483]/20">
            <span className="text-xs text-[#A9B1BD] block">You Pay (11 Months)</span>
            <strong className="font-heading text-xl text-[#F5EFE6]">{formatINR(totalPaid)}</strong>
          </div>
          <div className="p-4 rounded-2xl bg-[#11171F]/70 border border-[#D4B483]/20">
            <span className="text-xs text-[#A9B1BD] block">SV Jewellers Bonus</span>
            <strong className="font-heading text-xl text-emerald-400">+{formatINR(bonus)}</strong>
          </div>
          <div className="p-4 rounded-2xl bg-[#D4B483]/15 border border-[#F0D9A8]">
            <span className="text-xs text-[#F0D9A8] block">Total Jewellery Value</span>
            <strong className="font-heading text-2xl gold-gradient-text">{formatINR(maturity)}</strong>
          </div>
        </div>

        <div className="text-center">
          <Link href="/contact" className="inline-block px-8 py-3.5 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
            Enroll via Video Call or Showroom
          </Link>
        </div>
      </div>
    </div>
  );
}
