import { CategoryLanding } from "@/components/CategoryLanding";
import { CATEGORIES } from "@/data/categories";

export default function GoldLandingPage() {
  const cat = CATEGORIES.find((c) => c.slug === "plain-gold-jewellery")!;
  return (
    <CategoryLanding
      eyebrow="BIS 916 HUID Hallmarked"
      title="22K & 18K Gold Collections"
      subtitle="Heritage 22K plain gold harams, kadas, chains, 18K blush rose gold, and Swiss-cut C.Z. collections."
      heroImage={cat.image}
      categories={["plain-gold-jewellery", "rose-gold-jewellery", "cz-jewellery"]}
      promoTitle="SwarnaVriddhi 11+1 Monthly Gold Plan"
      promoDesc="Save monthly and receive 100% of your 12th instalment as a bonus from S. V. Jewellers."
      promoHref="/gold-savings-scheme"
    />
  );
}
