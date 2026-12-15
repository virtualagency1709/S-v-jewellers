"use client";

import { useState } from "react";
import { Video, MapPin, Phone, MessageCircle, CheckCircle2, Clock } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const SHOWROOM_HOURS = [
  { day: "Monday", hours: "10:30 AM – 8:00 PM" },
  { day: "Tuesday", hours: "10:30 AM – 8:00 PM" },
  { day: "Wednesday", hours: "10:30 AM – 8:00 PM" },
  { day: "Thursday", hours: "10:30 AM – 8:00 PM" },
  { day: "Friday", hours: "10:30 AM – 8:00 PM" },
  { day: "Saturday", hours: "10:30 AM – 8:00 PM" },
  { day: "Sunday", hours: "Closed", closed: true },
];

export default function ContactPage() {
  const { showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast("Appointment / Enquiry confirmed! Our stylist will reach out shortly.");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4B483]">Concierge & Showroom</span>
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text mt-2">
          Visit S. V. Jewellers or Book a Video Call
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <div className="glass-card rounded-2xl p-6 space-y-4 text-xs sm:text-sm">
            <h2 className="font-heading text-lg text-[#F0D9A8]">Flagship Showroom — Ahmedabad</h2>
            <p className="flex items-start gap-2.5 text-[#A9B1BD] leading-relaxed">
              <MapPin className="w-4 h-4 text-[#D4B483] shrink-0 mt-1" />
              <span>
                Vaibhav Tower, Vastrapur, Gl/7, Premchand Nagar Rd, near Mansi Towers, opposite Nalanda Complex,
                Vastrapur, Ahmedabad, Gujarat 380015
              </span>
            </p>
            <p className="flex items-center gap-2.5 text-[#A9B1BD]">
              <Phone className="w-4 h-4 text-[#D4B483] shrink-0" />
              <a href="tel:+919825489873" className="text-[#F5EFE6] hover:text-[#F0D9A8] font-medium">
                +91 98254 89873
              </a>
              <span>•</span>
              <a href="tel:07926765091" className="text-[#A9B1BD] hover:text-[#F0D9A8]">
                079 2676 5091
              </a>
            </p>

            {/* Showroom Hours */}
            <div className="pt-3 border-t border-[#D4B483]/20">
              <h3 className="font-heading text-xs uppercase tracking-wider text-[#F0D9A8] flex items-center gap-1.5 mb-2.5">
                <Clock className="w-3.5 h-3.5 text-[#D4B483]" /> Showroom Hours
              </h3>
              <div className="space-y-1.5 text-xs">
                {SHOWROOM_HOURS.map((item) => (
                  <div key={item.day} className="flex justify-between">
                    <span className="text-[#A9B1BD]">{item.day}</span>
                    <span className={item.closed ? "text-rose-400 font-medium" : "text-[#F5EFE6]"}>
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href="tel:07926765091"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full btn-outline-gold text-xs"
              >
                <Phone className="w-3.5 h-3.5" /> Call Showroom
              </a>
              <a
                href="https://wa.me/919825489873"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Concierge
              </a>
            </div>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden h-52 border border-[#D4B483]/30">
            <iframe
              title="S. V. Jewellers Vastrapur Ahmedabad"
              src="https://www.openstreetmap.org/export/embed.html?bbox=72.521%2C23.028%2C72.539%2C23.040&layer=mapnik"
              className="w-full h-full border-0 opacity-85"
              loading="lazy"
            />
          </div>
        </div>

        <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 h-fit">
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
                  <option>10:30 AM – 1:00 PM (Mon–Sat)</option>
                  <option>1:30 PM – 5:00 PM (Mon–Sat)</option>
                  <option>5:30 PM – 8:00 PM (Mon–Sat)</option>
                </select>
              </div>
              <textarea rows={4} placeholder="Which jewellery pieces or custom design would you like to view?" className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]" />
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
