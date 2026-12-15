import { FiligreeDivider } from "@/components/FiligreeDivider";

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div className="text-center">
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text">Privacy Policy</h1>
        <FiligreeDivider />
      </div>
      <div className="glass-card rounded-2xl p-6 space-y-3 text-xs sm:text-sm text-[#A9B1BD] leading-relaxed">
        <p>S. V. Jewellers respects your privacy and complies with India&apos;s Digital Personal Data Protection (DPDP) Act.</p>
        <p>Your contact details, custom jewellery sketches, and GST billing information are encrypted and used solely for order fulfilment, hallmark certification, and concierge support.</p>
      </div>
    </div>
  );
}
