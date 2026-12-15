import { CustomOrderRequest, MetalRates, Product } from "./types";
import { DEFAULT_RATES } from "./pricing";
import { PRODUCTS } from "@/data/products";

export interface OrderRecord {
  id: string;
  orderNumber: string;
  invoiceNumber: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  pincode: string;
  paymentMethod: "RAZORPAY_UPI" | "RAZORPAY_CARD" | "COD";
  subtotal: number;
  gstAmount: number;
  discount: number;
  totalAmount: number;
  status: "CONFIRMED" | "IN_MAKING" | "QUALITY_CHECK" | "SHIPPED" | "DELIVERED";
  items: { name: string; sku: string; quantity: number; price: number; size?: string }[];
  createdAt: string;
}

class ServerStore {
  rates: MetalRates = { ...DEFAULT_RATES };
  products: Product[] = [...PRODUCTS];
  customOrders: CustomOrderRequest[] = [
    {
      id: "co-1",
      quotationNumber: "SVQ-2026-1042",
      customerName: "Meera Kapoor",
      phone: "+91 98201 11223",
      email: "meera@example.com",
      jewelleryType: "Bridal Choker Set",
      metal: "22K Yellow Gold",
      purity: "22K",
      stonePreference: "Natural Emerald & Polki",
      approxWeightGrams: 48,
      budgetInr: 425000,
      size: "16 inch",
      occasion: "Wedding",
      deadline: "2027-01-25",
      description: "Looking for a royal Rajasthani choker with matching jhumkas and emerald drops.",
      referenceImages: [],
      status: "IN_MAKING",
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    },
  ];
  orders: OrderRecord[] = [
    {
      id: "ord-1",
      orderNumber: "SV-ORD-8821",
      invoiceNumber: "SV-INV-2026-001",
      customerName: "Aarav Malhotra",
      phone: "+91 98111 44556",
      email: "aarav@example.com",
      address: "42 Pali Hill, Bandra West, Mumbai",
      pincode: "400050",
      paymentMethod: "RAZORPAY_UPI",
      subtotal: 98000,
      gstAmount: 2940,
      discount: 1500,
      totalAmount: 99440,
      status: "SHIPPED",
      items: [{ name: "Maharani Solitaire Diamond Ring", sku: "SV-DIA-101", quantity: 1, price: 99440, size: "14" }],
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
  ];
}

const globalForStore = globalThis as unknown as { svStore?: ServerStore };
export const serverStore = globalForStore.svStore ?? new ServerStore();
if (!globalForStore.svStore) globalForStore.svStore = serverStore;
