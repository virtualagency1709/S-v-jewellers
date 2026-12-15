import { CategorySlug } from "@/lib/types";

export interface CategoryMeta {
  slug: CategorySlug;
  title: string;
  titleHi: string;
  subtitle: string;
  image: string;
  badge: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "real-diamond-jewellery",
    title: "Real Diamond Jewellery",
    titleHi: "असली हीरे के आभूषण",
    subtitle: "IGI & GIA Certified VVS-EF Solitaires & Bridal Sets",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80",
    badge: "IGI Certified",
  },
  {
    slug: "plain-gold-jewellery",
    title: "Plain Gold Jewellery",
    titleHi: "शुद्ध सोने के आभूषण",
    subtitle: "22K BIS 916 Hallmarked Heritage & Temple Designs",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80",
    badge: "BIS 916 HUID",
  },
  {
    slug: "cz-jewellery",
    title: "C.Z. Jewellery",
    titleHi: "सी.ज़ेड. ज्वेलरी",
    subtitle: "Swiss-Cut Cubic Zirconia in 18K & 22K Gold Finish",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
    badge: "Swiss Cut",
  },
  {
    slug: "rose-gold-jewellery",
    title: "Rose Gold Jewellery",
    titleHi: "रोज़ गोल्ड आभूषण",
    subtitle: "18K Blush Rose Gold Contemporary Luxury",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80",
    badge: "18K Blush Gold",
  },
  {
    slug: "sterling-925-silver",
    title: "Sterling 925 Silver",
    titleHi: "स्टर्लिंग 925 चांदी",
    subtitle: "Rhodium-Plated Hypoallergenic 925 Silver",
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=80",
    badge: "925 Stamped",
  },
  {
    slug: "silver-ornaments",
    title: "Silver Ornaments",
    titleHi: "चांदी के पारंपरिक आभूषण",
    subtitle: "Bridal Payal, Bichhiya, Kada & Oxidised Heritage",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80",
    badge: "Heritage Craft",
  },
  {
    slug: "silver-articles",
    title: "Silver Articles",
    titleHi: "चांदी की पूजा सामग्री व बर्तन",
    subtitle: "999 & 925 Silver Pooja Thalis, Idols, Utensils & Gifts",
    image: "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=900&q=80",
    badge: "999 Pure Silver",
  },
  {
    slug: "real-precious-stones",
    title: "Real Precious Stones",
    titleHi: "असली रत्न (जेमस्टोन)",
    subtitle: "Lab-Certified Ruby, Emerald, Neelam, Pearl & Coral",
    image: "https://images.unsplash.com/photo-1583937443566-6fe1a1c6e400?auto=format&fit=crop&w=900&q=80",
    badge: "Lab Certified",
  },
];
