"use client";

import { useState } from "react";
import { MessageCircle, Phone, Sparkles, X, Send, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/pricing";

export function FloatingActions() {
  const { toastMessage, rates } = useStore();
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    {
      role: "bot",
      text: "Namaste! Welcome to S. V. Jewellers. Ask me about today's 24K/22K gold rates, custom jewellery orders, BIS hallmarking, or gift recommendations.",
    },
  ]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");

    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, rates }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "bot", text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: `Today's 22K Gold rate is ${formatINR(rates.gold22k)}/g. You can also reach our jewellery stylists on WhatsApp at +91 98200 00000.`,
        },
      ]);
    }
  };

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 right-5 z-[90] glass-card px-4 py-3 rounded-xl border border-[#F0D9A8]/60 shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm text-[#F5EFE6]">
          <CheckCircle2 className="w-4 h-4 text-[#D4B483] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating Buttons Stack */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
        {/* AI Concierge Drawer */}
        {chatOpen && (
          <div className="w-80 sm:w-96 glass-card rounded-2xl overflow-hidden shadow-2xl border border-[#D4B483]/50 mb-1">
            <div className="bg-[#11171F] px-4 py-3 border-b border-[#D4B483]/25 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4B483]" />
                <div>
                  <p className="font-heading text-xs text-[#F0D9A8] tracking-wider">SV AI Concierge</p>
                  <p className="text-[10px] text-emerald-400">Online 24/7 • Instant Quotes</p>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-[#A9B1BD] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-64 overflow-y-auto p-3 space-y-2.5 text-xs bg-[#1B2430]/90">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-xl max-w-[85%] leading-relaxed ${
                    m.role === "user"
                      ? "ml-auto bg-[#D4B483] text-[#11171F] font-medium"
                      : "bg-[#11171F] text-[#F5EFE6] border border-[#D4B483]/20"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <form onSubmit={sendMessage} className="p-2.5 bg-[#11171F] border-t border-[#D4B483]/20 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about gold rate, rings, custom order..."
                className="flex-1 px-3 py-2 rounded-lg bg-[#1B2430] text-xs text-[#F5EFE6] border border-[#D4B483]/25 focus:outline-none focus:border-[#D4B483]"
              />
              <button type="submit" className="px-3 py-2 rounded-lg btn-gold-shimmer">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          <a
            href="tel:+919820000000"
            aria-label="Call Now"
            title="Call S. V. Jewellers"
            className="w-11 h-11 rounded-full bg-[#11171F] border border-[#D4B483]/50 text-[#F0D9A8] flex items-center justify-center shadow-lg hover:scale-105 transition"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={() => setChatOpen((v) => !v)}
            aria-label="AI Jewellery Assistant"
            title="24/7 AI Concierge"
            className="w-11 h-11 rounded-full btn-gold-shimmer flex items-center justify-center shadow-lg hover:scale-105 transition"
          >
            <Sparkles className="w-5 h-5" />
          </button>
          <a
            href="https://wa.me/919820000000?text=Namaste%20S.%20V.%20Jewellers!%20I%20would%20like%20to%20enquire%20about%20custom%20jewellery."
            target="_blank"
            rel="noreferrer"
            aria-label="Enquire on WhatsApp"
            title="WhatsApp Concierge"
            className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-[0_6px_22px_rgba(16,185,129,0.45)] hover:scale-105 transition"
          >
            <MessageCircle className="w-6 h-6" />
          </a>
        </div>
      </div>
    </>
  );
}
