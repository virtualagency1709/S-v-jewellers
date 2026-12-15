import { FiligreeDivider } from "@/components/FiligreeDivider";

export default function PoliciesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="text-center">
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text">
          Trust, Exchange & Store Policies
        </h1>
        <FiligreeDivider />
      </div>

      <section id="exchange" className="glass-card rounded-2xl p-6 space-y-2">
        <h2 className="font-heading text-xl text-[#F0D9A8]">100% Lifetime Exchange & Buy-Back</h2>
        <p className="text-xs sm:text-sm text-[#A9B1BD] leading-relaxed">
          All BIS 916/750 Hallmarked Gold and IGI-certified Diamond jewellery purchased from S. V. Jewellers qualifies
          for 100% prevailing gold-rate exchange value and transparent buy-back across India.
        </p>
      </section>

      <section id="shipping" className="glass-card rounded-2xl p-6 space-y-2">
        <h2 className="font-heading text-xl text-[#F0D9A8]">Free Insured Shipping & 15-Day Returns</h2>
        <p className="text-xs sm:text-sm text-[#A9B1BD] leading-relaxed">
          Every parcel is 100% transit-insured via Sequel / BlueDart Value Logistics with OTP-verified delivery.
          Ready-to-ship jewellery can be returned unused with original tags & certificates within 15 days.
        </p>
      </section>

      <section id="privacy" className="glass-card rounded-2xl p-6 space-y-2">
        <h2 className="font-heading text-xl text-[#F0D9A8]">Privacy Policy & Indian DPDP Compliance</h2>
        <p className="text-xs sm:text-sm text-[#A9B1BD] leading-relaxed">
          Your personal data, custom design sketches, and GST billing details are encrypted and used strictly for order
          fulfilment and concierge updates.
        </p>
      </section>
    </div>
  );
}
