import { CategoryLanding } from "@/components/CategoryLanding";
import { CATEGORIES } from "@/data/categories";

export default function SilverArticlesLandingPage() {
  const cat = CATEGORIES.find((c) => c.slug === "silver-articles")!;
  return (
    <CategoryLanding
      eyebrow="999 Pure & 925 Sterling Silver"
      title="Silver Articles & Ornaments"
      subtitle="Auspicious 999 silver Laxmi-Ganesh idols, nakshi pooja thalis, coins, bridal payal & 925 sterling jewellery."
      heroImage={cat.image}
      categories={["silver-articles", "silver-ornaments", "sterling-925-silver"]}
      promoTitle="Corporate & Wedding Bulk Silver Gifting"
      promoDesc="Custom engraved 999 silver coins and velvet-boxed pooja articles available for weddings & festivals."
      promoHref="/customise"
    />
  );
}
