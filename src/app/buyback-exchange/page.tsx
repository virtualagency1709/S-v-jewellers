import { FiligreeDivider } from "@/components/FiligreeDivider";

export default function BuybackExchangePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div className="text-center">
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text">Lifetime Buy-Back & Exchange</h1>
        <FiligreeDivider />
      </div>
      <div className="glass-card rounded-2xl p-6 space-y-3 text-xs sm:text-sm text-[#A9B1BD] leading-relaxed">
        <p><strong className="text-[#F0D9A8]">100% Gold Exchange:</strong> Upgrade any BIS 916/750 hallmarked S. V. Jewellers gold ornament at 100% prevailing bullion rate with zero purity deduction.</p>
        <p><strong className="text-[#F0D9A8]">100% Diamond Exchange / 90% Cash Buy-Back:</strong> Natural IGI/GIA certified diamonds qualify for 100% value on exchange and 90% value on buy-back.</p>
        <p><strong className="text-[#F0D9A8]">Old Gold Testing:</strong> Bring your old gold to our Vastrapur, Ahmedabad showroom for complimentary XRF karatmeter purity testing.</p>
      </div>
    </div>
  );
}
