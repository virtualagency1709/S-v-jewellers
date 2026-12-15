import { MetalRates, PriceBreakdown, Product } from "./types";

export const DEFAULT_RATES: MetalRates = {
  gold24k: 7850,
  gold22k: 7195,
  gold18k: 5890,
  silver999: 96,
  silver925: 89,
  updatedAt: new Date().toISOString(),
  source: "IBJA Live Reference",
};

export function getRateForPurity(product: Pick<Product, "metal" | "purity" | "category">, rates: MetalRates): number {
  if (product.purity === "24K") return rates.gold24k;
  if (product.purity === "22K") return rates.gold22k;
  if (product.purity === "18K") return rates.gold18k;
  if (product.purity === "14K") return Math.round(rates.gold24k * 0.585);
  if (product.purity === "999") return rates.silver999;
  if (product.purity === "925") return rates.silver925;
  if (product.metal === "SILVER") return rates.silver925;
  if (product.category === "real-precious-stones") return 0;
  return rates.gold22k;
}

export function calculateProductPrice(product: Product, rates: MetalRates): PriceBreakdown {
  const ratePerGram = getRateForPurity(product, rates);
  const metalValue = Math.round(ratePerGram * product.weightGrams);

  let makingCharges = 0;
  if (product.makingChargeType === "PERCENTAGE") {
    makingCharges = Math.round(metalValue * (product.makingChargeValue / 100));
  } else if (product.makingChargeType === "PER_GRAM") {
    makingCharges = Math.round(product.weightGrams * product.makingChargeValue);
  } else {
    makingCharges = Math.round(product.makingChargeValue);
  }

  const stoneCharges = Math.round(product.stoneCharge || 0);
  const subtotal = metalValue + makingCharges + stoneCharges;
  const gstAmount = Math.round(subtotal * 0.03); // 3% GST on jewellery in India
  const totalPrice = subtotal + gstAmount;

  return {
    metalValue,
    makingCharges,
    stoneCharges,
    subtotal,
    gstAmount,
    totalPrice,
    appliedRatePerGram: ratePerGram,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
