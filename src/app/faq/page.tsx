import { FiligreeDivider } from "@/components/FiligreeDivider";

const FAQS = [
  { q: "Are all gold ornaments BIS HUID Hallmarked?", a: "Yes, every 22K and 18K gold piece carries a government-verified BIS HUID hallmark." },
  { q: "How long does a custom jewellery order take?", a: "3D CAD previews are shared within 24 hours. Crafting and insured delivery take 7–14 days." },
  { q: "Is shipping insured across India?", a: "Yes, 100% transit insurance is included free on every order via Sequel / BlueDart Value Logistics." },
  { q: "Can I book a live video call before ordering?", a: "Yes! Book a slot on our Contact page or call our Vastrapur, Ahmedabad showroom at 079 2676 5091." },
];

export default function FaqPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div className="text-center">
        <h1 className="font-heading text-3xl sm:text-4xl gold-gradient-text">Frequently Asked Questions</h1>
        <FiligreeDivider />
      </div>
      <div className="space-y-4">
        {FAQS.map((f) => (
          <div key={f.q} className="glass-card rounded-2xl p-5">
            <h2 className="font-heading text-base text-[#F0D9A8]">{f.q}</h2>
            <p className="text-xs sm:text-sm text-[#A9B1BD] mt-1.5">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
