"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, ShieldCheck } from "lucide-react";
import { FiligreeDivider } from "./FiligreeDivider";

export function Footer() {
  return (
    <footer className="bg-[#11171F] text-[#F5EFE6] border-t border-[#D4B483]/25 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FiligreeDivider showStars />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#D4B483]/60">
                <Image src="/images/sv-logo.jpg" alt="S. V. Jewellers" fill className="object-cover" />
              </div>
              <div>
                <h3 className="font-heading text-lg tracking-[0.2em] gold-gradient-text font-semibold">
                  S. V. JEWELLERS
                </h3>
                <p className="font-script italic text-xs text-[#D4B483]">
                  Customise Premium Jewellery As Per Your Choice
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#A9B1BD]">
              Crafting royal Indian heritage & bespoke luxury jewellery — Real Diamonds, 22K BIS Hallmarked Gold,
              18K Rose Gold, C.Z., 925 Sterling Silver, Silver Articles & Certified Precious Gemstones.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-full border border-[#D4B483]/30 flex items-center justify-center hover:border-[#F0D9A8] hover:text-[#F0D9A8] transition">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-9 h-9 rounded-full border border-[#D4B483]/30 flex items-center justify-center hover:border-[#F0D9A8] hover:text-[#F0D9A8] transition">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-9 h-9 rounded-full border border-[#D4B483]/30 flex items-center justify-center hover:border-[#F0D9A8] hover:text-[#F0D9A8] transition">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Collections & Services */}
          <div>
            <h4 className="font-heading text-sm uppercase tracking-[0.2em] text-[#F0D9A8] mb-4">
              Collections & Bespoke
            </h4>
            <ul className="space-y-2.5 text-xs text-[#A9B1BD]">
              <li><Link href="/collections/real-diamond-jewellery" className="hover:text-[#F0D9A8]">Real Diamond Jewellery</Link></li>
              <li><Link href="/collections/plain-gold-jewellery" className="hover:text-[#F0D9A8]">22K Plain Gold Jewellery</Link></li>
              <li><Link href="/collections/rose-gold-jewellery" className="hover:text-[#F0D9A8]">18K Rose Gold Jewellery</Link></li>
              <li><Link href="/collections/sterling-925-silver" className="hover:text-[#F0D9A8]">Sterling 925 Silver</Link></li>
              <li><Link href="/collections/silver-articles" className="hover:text-[#F0D9A8]">Silver Pooja Articles</Link></li>
              <li><Link href="/collections/real-precious-stones" className="hover:text-[#F0D9A8]">Certified Precious Stones</Link></li>
              <li><Link href="/customise" className="text-[#D4B483] hover:text-[#F0D9A8]">Customise Your Jewellery</Link></li>
              <li><Link href="/order-tracking" className="hover:text-[#F0D9A8]">Track Custom Order</Link></li>
            </ul>
          </div>

          {/* Policies & Care */}
          <div>
            <h4 className="font-heading text-sm uppercase tracking-[0.2em] text-[#F0D9A8] mb-4">
              Trust & Policies
            </h4>
            <ul className="space-y-2.5 text-xs text-[#A9B1BD]">
              <li><Link href="/heritage" className="hover:text-[#F0D9A8]">About S. V. Jewellers</Link></li>
              <li><Link href="/diamond-guide" className="hover:text-[#F0D9A8]">Diamond 4Cs Guide</Link></li>
              <li><Link href="/jewellery-care" className="hover:text-[#F0D9A8]">Jewellery Care Guide</Link></li>
              <li><Link href="/gold-savings-scheme" className="hover:text-[#F0D9A8]">SwarnaVriddhi 11+1 Plan</Link></li>
              <li><Link href="/buyback-exchange" className="hover:text-[#F0D9A8]">Lifetime Buy-Back & Exchange</Link></li>
              <li><Link href="/shipping-returns" className="hover:text-[#F0D9A8]">Insured Shipping & Returns</Link></li>
              <li><Link href="/faq" className="hover:text-[#F0D9A8]">FAQ</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#F0D9A8]">Privacy Policy</Link> & <Link href="/terms" className="hover:text-[#F0D9A8]">Terms</Link></li>
              <li><Link href="/contact" className="hover:text-[#F0D9A8]">Book Video-Call Appointment</Link></li>
            </ul>
          </div>

          {/* Flagship Boutique & Map */}
          <div>
            <h4 className="font-heading text-sm uppercase tracking-[0.2em] text-[#F0D9A8] mb-4">
              Flagship Showroom
            </h4>
            <div className="space-y-2.5 text-xs text-[#A9B1BD]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4B483] shrink-0 mt-0.5" />
                <span>
                  Vaibhav Tower, Vastrapur, Gl/7, Premchand Nagar Rd, near Mansi Towers, opp. Nalanda Complex,
                  Vastrapur, Ahmedabad, Gujarat 380015
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4B483] shrink-0" />
                <a href="tel:+919825489873" className="hover:text-[#F0D9A8]">+91 98254 89873</a>
                <span>•</span>
                <a href="tel:07926765091" className="hover:text-[#F0D9A8]">079 2676 5091</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4B483] shrink-0" />
                <a href="mailto:concierge@svjewellers.in" className="hover:text-[#F0D9A8]">concierge@svjewellers.in</a>
              </p>
            </div>
            <div className="mt-4 rounded-xl overflow-hidden border border-[#D4B483]/25 h-28 bg-[#1B2430]">
              <iframe
                title="S. V. Jewellers Vastrapur Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=72.521%2C23.028%2C72.539%2C23.040&layer=mapnik"
                className="w-full h-full border-0 opacity-80 grayscale contrast-125"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Payment & Certification Bar */}
        <div className="mt-10 pt-6 border-t border-[#D4B483]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A9B1BD]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-[#D4B483]">
              <ShieldCheck className="w-4 h-4" /> 100% Certified:
            </span>
            {["BIS 916 HUID", "IGI", "GIA", "UPI", "Razorpay", "Visa", "RuPay", "COD"].map((badge) => (
              <span key={badge} className="px-2 py-0.5 rounded bg-[#1B2430] border border-[#D4B483]/20 text-[10px]">
                {badge}
              </span>
            ))}
          </div>
          <p>© {new Date().getFullYear()} S. V. Jewellers. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
