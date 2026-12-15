export type MetalType = "GOLD" | "ROSE_GOLD" | "SILVER" | "PLATINUM";
export type PurityType = "24K" | "22K" | "18K" | "14K" | "925" | "999" | "NONE";
export type CategorySlug =
  | "real-diamond-jewellery"
  | "plain-gold-jewellery"
  | "cz-jewellery"
  | "rose-gold-jewellery"
  | "sterling-925-silver"
  | "silver-ornaments"
  | "silver-articles"
  | "real-precious-stones";

export interface MetalRates {
  gold24k: number; // INR per gram
  gold22k: number;
  gold18k: number;
  silver999: number;
  silver925: number;
  updatedAt: string;
  source?: string;
}

export interface Product {
  id: string;
  sku: string;
  huid?: string;
  name: string;
  nameHi: string;
  slug: string;
  category: CategorySlug;
  categoryLabel: string;
  subCategory: string;
  metal: MetalType;
  purity: PurityType;
  weightGrams: number;
  makingChargeType: "PERCENTAGE" | "PER_GRAM" | "FLAT";
  makingChargeValue: number;
  stoneCharge: number;
  stoneType?: string;
  certification: string; // e.g. "BIS 916 Hallmarked" | "IGI Certified" | "925 Hallmarked"
  gender: "Women" | "Men" | "Unisex" | "Kids";
  occasion: "Wedding" | "Engagement" | "Festive" | "Daily Wear" | "Gifting" | "Pooja";
  inStock: boolean;
  stockCount: number;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  rating: number;
  reviewCount: number;
  images: string[];
  videoUrl?: string;
  description: string;
  descriptionHi: string;
  sizes?: string[];
  deliveryDays: number;
}

export interface PriceBreakdown {
  metalValue: number;
  makingCharges: number;
  stoneCharges: number;
  subtotal: number;
  gstAmount: number; // 3% Indian Jewellery GST
  totalPrice: number;
  appliedRatePerGram: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  giftWrap?: boolean;
  giftMessage?: string;
  customNote?: string;
}

export interface CustomOrderRequest {
  id?: string;
  quotationNumber?: string;
  customerName: string;
  phone: string;
  email: string;
  jewelleryType: string;
  metal: string;
  purity: string;
  stonePreference: string;
  approxWeightGrams: number;
  budgetInr: number;
  size: string;
  occasion: string;
  deadline: string;
  description: string;
  referenceImages: string[];
  status?: "RECEIVED" | "DESIGN_APPROVED" | "IN_MAKING" | "QUALITY_CHECK" | "SHIPPED";
  createdAt?: string;
}
