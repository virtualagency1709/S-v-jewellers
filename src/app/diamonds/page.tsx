import { CategoryLanding } from "@/components/CategoryLanding";
import { CATEGORIES } from "@/data/categories";

export default function DiamondsLandingPage() {
  const cat = CATEGORIES.find((c) => c.slug === "real-diamond-jewellery")!;
  return (
    <CategoryLanding
      eyebrow="IGI & GIA Certified"
      title="Real Diamond Jewellery"
      subtitle="VVS-EF natural diamonds handcrafted in 18K gold — solitaires, bridal chokers, drops & mangalsutras."
      heroImage={cat.image}
      categories={["real-diamond-jewellery"]}
      promoTitle="Diamond Festival — Flat 20% Off on Making Charges"
      promoDesc="Every diamond piece comes with an official IGI/GIA certificate and 100% lifetime exchange guarantee."
      promoHref="/diamond-guide"
    />
  );
}
