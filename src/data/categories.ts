import { CategorySlug } from "@/lib/types";

export interface CategoryMeta {
  slug: CategorySlug;
  title: string;
  titleHi: string;
  subtitle: string;
  image: string;
  badge: string;
  subCategories: string[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    "slug": "real-diamond-jewellery",
    "title": "Real Diamond Jewellery",
    "titleHi": "असली हीरे के आभूषण",
    "subtitle": "IGI & GIA Certified VVS-EF Solitaires & Bridal Sets",
    "image": "https://plus.unsplash.com/premium_photo-1681276170281-cf50a487a1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "badge": "IGI Certified",
    "subCategories": [
      "Rings",
      "Earrings",
      "Pendants",
      "Necklaces",
      "Bracelets",
      "Mangalsutra"
    ]
  },
  {
    "slug": "plain-gold-jewellery",
    "title": "Plain Gold Jewellery",
    "titleHi": "शुद्ध सोने के आभूषण",
    "subtitle": "22K BIS 916 Hallmarked Heritage & Temple Designs",
    "image": "https://plus.unsplash.com/premium_photo-1709033404514-c3953af680b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "badge": "BIS 916 HUID",
    "subCategories": [
      "Chains",
      "Rings",
      "Bangles",
      "Earrings",
      "Pendants",
      "Coins"
    ]
  },
  {
    "slug": "cz-jewellery",
    "title": "C.Z. Jewellery",
    "titleHi": "सी.ज़ेड. ज्वेलरी",
    "subtitle": "Swiss-Cut Cubic Zirconia in 18K & 22K Gold Finish",
    "image": "https://images.unsplash.com/photo-1600685890506-593fdf55949b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "badge": "Swiss Cut",
    "subCategories": [
      "Sets",
      "Earrings",
      "Rings",
      "Necklaces",
      "Bridal"
    ]
  },
  {
    "slug": "rose-gold-jewellery",
    "title": "Rose Gold Jewellery",
    "titleHi": "रोज़ गोल्ड आभूषण",
    "subtitle": "18K Blush Rose Gold Contemporary Luxury",
    "image": "https://plus.unsplash.com/premium_photo-1674700256686-ea9543aa450e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "badge": "18K Blush Gold",
    "subCategories": [
      "Rings",
      "Bracelets",
      "Pendants",
      "Earrings"
    ]
  },
  {
    "slug": "sterling-925-silver",
    "title": "Sterling 925 Silver Jewellery",
    "titleHi": "स्टर्लिंग 925 चांदी",
    "subtitle": "Rhodium-Plated Hypoallergenic 925 Silver",
    "image": "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "badge": "925 Stamped",
    "subCategories": [
      "Rings",
      "Anklets",
      "Chains",
      "Bracelets",
      "Earrings"
    ]
  },
  {
    "slug": "silver-ornaments",
    "title": "Silver Ornaments",
    "titleHi": "चांदी के पारंपरिक आभूषण",
    "subtitle": "Bridal Payal, Bichiya, Kada, Kamarband & Mangalsutra",
    "image": "https://plus.unsplash.com/premium_photo-1673285096761-79e49ff5b760?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "badge": "Heritage Craft",
    "subCategories": [
      "Payal",
      "Bichiya",
      "Kada",
      "Kamarband",
      "Mangalsutra"
    ]
  },
  {
    "slug": "silver-articles",
    "title": "Silver Articles",
    "titleHi": "चांदी की पूजा सामग्री व बर्तन",
    "subtitle": "999 & 925 Silver Pooja Thalis, Idols, Utensils & Coins",
    "image": "https://plus.unsplash.com/premium_photo-1664392019866-cd3bceacc3ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "badge": "999 Pure Silver",
    "subCategories": [
      "Pooja Thali",
      "Glass & Plates",
      "Idols",
      "Gift Items",
      "Coins"
    ]
  },
  {
    "slug": "real-precious-stones",
    "title": "Real Precious Stones",
    "titleHi": "असली रत्न (जेमस्टोन)",
    "subtitle": "Lab-Certified Ruby, Emerald, Sapphire, Pearl & Coral",
    "image": "https://plus.unsplash.com/premium_photo-1675191782064-05088cbe42d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "badge": "Lab Certified",
    "subCategories": [
      "Ruby",
      "Emerald",
      "Blue Sapphire",
      "Yellow Sapphire",
      "Pearl",
      "Red Coral",
      "Hessonite",
      "Cat's Eye"
    ]
  }
];
