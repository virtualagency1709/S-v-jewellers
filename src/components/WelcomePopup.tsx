"use client";

import { useEffect, useState } from "react";
import { X, Sparkles, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function WelcomePopup() {
  const { showToast } = useStore();
  const [open, setOpen] = useState(false);
  const [contact, setContact] = useState("");
  const [claimed, setClaimed] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("sv_welcome_popup");
    if (seen) return;
    const t = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem("sv_welcome_popup", "1");
    }, 3500);
    return () => clearTimeout(t);
  }, []);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setClaimed(true);
    showToast("10% Off code SVWELCOME10 unlocked!");
  };

  return (
    <div className="fixed inset-0 z-[85] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="glass-card rounded-3xl max-w-md w-full p-7 relative border border-[#F0D9A8]/60 text-center shadow-2xl">
        <button
          onClick={() => setOpen(false)}
          aria-label="Close welcome offer"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#11171F] border border-[#D4B483]/40 flex items-center justify-center text-[#A9B1BD] hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        <Sparkles className="w-9 h-9 text-[#D4B483] mx-auto mb-3" />
        <span className="text-[10px] uppercase tracking-[0.28em] text-[#D4B483]">
          Royal Welcome Privilege
        </span>
        <h3 className="font-heading text-2xl gold-gradient-text mt-1">
          10% Off On Your First Order
        </h3>
        <p className="text-xs text-[#A9B1BD] mt-2 leading-relaxed">
          Enter your Email or WhatsApp number to receive your instant privilege code & private collection previews.
        </p>

        {claimed ? (
          <div className="mt-5 p-4 rounded-2xl bg-[#11171F]/80 border border-emerald-500/40">
            <CheckCircle2 className="w-7 h-7 text-emerald-400 mx-auto mb-1.5" />
            <p className="text-xs text-[#F5EFE6]">Your code is unlocked:</p>
            <p className="font-heading text-lg text-[#F0D9A8] tracking-widest mt-1">SVWELCOME10</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <input
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Email or WhatsApp (+91 98XXX XXXXX)"
              className="w-full px-4 py-3 rounded-xl bg-[#11171F] border border-[#D4B483]/35 text-xs text-[#F5EFE6] focus:outline-none focus:border-[#F0D9A8]"
            />
            <button type="submit" className="w-full py-3 rounded-xl btn-gold-shimmer text-xs uppercase tracking-wider">
              Unlock 10% Off
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
