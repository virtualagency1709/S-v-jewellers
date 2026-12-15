"use client";

import { useState } from "react";
import { Video, MapPin, Phone, MessageCircle, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ContactPage() {
  const { showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast("Appointment / Enquiry confirmed! Our stylist will WhatsApp you shortly.");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">Concierge & Showroom</span>
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text mt-2">
          Book a Video-Call or Visit Us
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-card rounded-2xl p-6 space-y-3 text-xs sm:text-sm">
            <h2 className="font-heading text-lg text-[#F0D9A8]">Flagship Boutique</h2>
            <p className="flex items-start gap-2 text-[#A9B1BD]">
              <MapPin className="w-4 h-4 text-[#D4B483] shrink-0 mt-0.5" />
              Zaveri Heritage Arcade, MG Road, Johari Bazaar, Jaipur / Mumbai, India
            </p>
            <p className="flex items-center gap-2 text-[#A9B1BD]">
              <Phone className="w-4 h-4 text-[#D4B483]" /> +91 98200 00000 (10:30 AM – 8:30 PM IST)
            </p>
            <a
              href="https://wa.me/919820000000"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 text-white text-xs"
            >
              <MessageCircle className="w-4 h-4" /> Instant WhatsApp Concierge
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
              <h3 className="font-heading text-xl text-[#F0D9A8]">Video-Call Slot Requested</h3>
              <p className="text-xs text-[#A9B1BD] mt-2">
                Our senior jewellery consultant will send your WhatsApp Video / Zoom link within 30 minutes.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-heading text-lg text-[#F0D9A8] flex items-center gap-2">
                <Video className="w-5 h-5 text-[#D4B483]" /> Book Live Video-Call Shopping
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required placeholder="Your Name *" className="px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]" />
                <input required placeholder="WhatsApp Number *" className="px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="date" required className="px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]" />
                <select className="px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]">
                  <option>11:00 AM – 1:00 PM</option>
                  <option>2:00 PM – 5:00 PM</option>
                  <option>5:30 PM – 8:00 PM</option>
                </select>
              </div>
              <textarea rows={3} placeholder="Which jewellery pieces or custom design would you like to view?" className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]" />
              <button type="submit" className="w-full py-3.5 rounded-xl btn-gold-shimmer text-xs uppercase tracking-wider">
                Confirm Appointment
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
