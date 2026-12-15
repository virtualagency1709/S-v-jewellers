import { FiligreeDivider } from "@/components/FiligreeDivider";

export default function ShippingReturnsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div className="text-center">
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text">Insured Shipping & Returns</h1>
        <FiligreeDivider />
      </div>
      <div className="glass-card rounded-2xl p-6 space-y-3 text-xs sm:text-sm text-[#A9B1BD] leading-relaxed">
        <p><strong className="text-[#F0D9A8]">Free Insured Shipping:</strong> All orders across India are shipped in tamper-evident, 100% insured packaging with OTP-verified delivery.</p>
        <p><strong className="text-[#F0D9A8]">15-Day Easy Returns:</strong> Ready-to-ship jewellery may be returned unused within 15 days with original tags, velvet box, and BIS/IGI certificates.</p>
      </div>
    </div>
  );
}
