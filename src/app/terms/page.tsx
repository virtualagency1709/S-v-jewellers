import { FiligreeDivider } from "@/components/FiligreeDivider";

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div className="text-center">
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text">Terms & Conditions</h1>
        <FiligreeDivider />
      </div>
      <div className="glass-card rounded-2xl p-6 space-y-3 text-xs sm:text-sm text-[#A9B1BD] leading-relaxed">
        <p>All prices displayed include 3% GST and are dynamically calculated based on live bullion rates, weight, making charges, and stone charges.</p>
        <p>Customised orders enter production upon design approval and advance confirmation. Standard Ahmedabad jurisdiction applies.</p>
      </div>
    </div>
  );
}
