"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, RotateCcw } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export default function JewelleryQuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ occasion: "", metal: "", budget: 150000 });

  const questions = [
    {
      title: "What is the special occasion?",
      options: ["Wedding", "Engagement", "Festive", "Daily Wear", "Gifting", "Pooja"],
      key: "occasion" as const,
    },
    {
      title: "Which metal speaks to your style?",
      options: ["GOLD", "ROSE_GOLD", "SILVER"],
      labels: { GOLD: "Classic Yellow Gold / Diamond", ROSE_GOLD: "18K Blush Rose Gold", SILVER: "925 / 999 Pure Silver" },
      key: "metal" as const,
    },
    {
      title: "What is your comfortable budget?",
      options: ["25000", "75000", "200000", "500000"],
      labels: { "25000": "Under ₹25,000", "75000": "Up to ₹75,000", "200000": "Up to ₹2,00,000", "500000": "Royal ₹2,00,000+" },
      key: "budget" as const,
    },
  ];

  const handleSelect = (val: string) => {
    const q = questions[step];
    setAnswers((prev) => ({
      ...prev,
      [q.key]: q.key === "budget" ? Number(val) : val,
    }));
    setStep((s) => s + 1);
  };

  const recommendations = PRODUCTS.filter((p) => {
    const occMatch = !answers.occasion || p.occasion === answers.occasion;
    const metMatch = !answers.metal || p.metal === answers.metal;
    return occMatch || metMatch;
  }).slice(0, 4);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <Sparkles className="w-8 h-8 text-[#D4B483] mx-auto mb-2" />
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text">
          AI Jewellery Finder
        </h1>
        <p className="text-xs sm:text-sm text-[#A9B1BD] mt-2">
          Answer 3 quick questions and let our concierge curate your ideal match.
        </p>
      </div>

      {step < questions.length ? (
        <div className="glass-card rounded-3xl p-8 max-w-xl mx-auto text-center">
          <span className="text-xs text-[#D4B483] uppercase tracking-widest">
            Step {step + 1} of {questions.length}
          </span>
          <h2 className="font-heading text-2xl mt-2 mb-6">{questions[step].title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {questions[step].options.map((opt) => {
              const labelMap = (questions[step] as { labels?: Record<string, string> }).labels;
              return (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  className="p-4 rounded-2xl glass-card glass-card-hover text-sm font-medium hover:text-[#F0D9A8]"
                >
                  {labelMap ? labelMap[opt] : opt}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-2xl text-[#F0D9A8]">Curated For You</h2>
            <button
              onClick={() => setStep(0)}
              className="px-4 py-2 rounded-full btn-outline-gold text-xs flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommendations.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/custom-order" className="px-7 py-3.5 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
              Or Customise Something Unique
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
