import { CategoryLanding } from "@/components/CategoryLanding";
import { CATEGORIES } from "@/data/categories";

export default function GemstonesLandingPage() {
  const cat = CATEGORIES.find((c) => c.slug === "real-precious-stones")!;
  return (
    <CategoryLanding
      eyebrow="GII & IGI Lab Certified"
      title="Real Precious Stones"
      subtitle="Natural unheated Burmese Ruby, Zambian Emerald, Ceylon Blue & Yellow Sapphire, South Sea Pearl & Italian Coral."
      heroImage={cat.image}
      categories={["real-precious-stones"]}
      promoTitle="Unsure Which Gemstone Suits Your Rashi?"
      promoDesc="Take our 30-second gemstone finder quiz or book a video consultation with our gemologist."
      promoHref="/quiz"
    />
  );
}
