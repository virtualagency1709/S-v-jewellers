"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Printer, CheckCircle2, CreditCard } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { calculateProductPrice, formatINR } from "@/lib/pricing";

export default function CheckoutPage() {
  const { cart, rates, clearCart, showToast } = useStore();
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    address: "",
    pincode: "",
    paymentMethod: "RAZORPAY_UPI" as "RAZORPAY_UPI" | "RAZORPAY_CARD" | "COD",
    coupon: "",
    giftMessage: "",
  });
  const [discount, setDiscount] = useState(0);
  const [placedOrder, setPlacedOrder] = useState<{
    orderNumber: string;
    invoiceNumber: string;
    totalAmount: number;
    gstAmount: number;
    customerName: string;
    address: string;
    items: { name: string; quantity: number; price: number }[];
  } | null>(null);

  const subtotalWithGst = cart.reduce(
    (sum, item) => sum + calculateProductPrice(item.product, rates).totalPrice * item.quantity,
    0
  );
  const gstAmount = Math.round((subtotalWithGst / 1.03) * 0.03);
  const finalTotal = Math.max(0, subtotalWithGst - discount);

  const applyCoupon = () => {
    if (form.coupon.trim().toUpperCase() === "SVROYAL1500") {
      setDiscount(1500);
      showToast("Coupon SVROYAL1500 applied! ₹1,500 off.");
    } else {
      showToast("Invalid coupon. Try SVROYAL1500.");
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    const items = cart.map((c) => ({
      name: c.product.name,
      sku: c.product.sku,
      quantity: c.quantity,
      price: calculateProductPrice(c.product, rates).totalPrice,
      size: c.selectedSize,
    }));

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        subtotal: subtotalWithGst - gstAmount,
        gstAmount,
        discount,
        totalAmount: finalTotal,
        items,
      }),
    });
    const data = await res.json();
    if (data.order) {
      setPlacedOrder(data.order);
      clearCart();
      showToast(`Order ${data.order.orderNumber} confirmed!`);
    }
  };

  if (placedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="glass-card rounded-3xl p-8 border-[#F0D9A8]/60">
          <div className="flex items-center justify-between border-b border-[#D4B483]/25 pb-5">
            <div className="flex items-center gap-3">
              <Image src="/images/sv-logo.jpg" alt="SV Jewellers" width={52} height={52} className="rounded-full border border-[#D4B483]" />
              <div>
                <h1 className="font-heading text-xl gold-gradient-text">S. V. JEWELLERS</h1>
                <p className="text-[11px] text-[#A9B1BD]">GST Tax Invoice • {placedOrder.invoiceNumber}</p>
              </div>
            </div>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl btn-outline-gold text-xs flex items-center gap-1.5 print:hidden"
            >
              <Printer className="w-4 h-4" /> Print GST Invoice
            </button>
          </div>

          <div className="mt-6 flex items-center gap-3 text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
            <div>
              <p className="font-heading text-lg">Order Confirmed: {placedOrder.orderNumber}</p>
              <p className="text-xs text-[#A9B1BD]">Email & WhatsApp confirmation dispatched automatically.</p>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-[#11171F]/70 border border-[#D4B483]/20 text-xs space-y-2">
            <p><strong>Billed To:</strong> {placedOrder.customerName}</p>
            <p><strong>Delivery Address:</strong> {placedOrder.address}</p>
            <div className="pt-2 border-t border-[#D4B483]/15 space-y-1">
              {placedOrder.items.map((it, i) => (
                <div key={i} className="flex justify-between">
                  <span>{it.name} × {it.quantity}</span>
                  <span>{formatINR(it.price * it.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-[#D4B483]/20 flex justify-between font-semibold text-sm text-[#F0D9A8]">
              <span>Total Paid (Incl. 3% GST)</span>
              <span>{formatINR(placedOrder.totalAmount)}</span>
            </div>
          </div>

          <div className="mt-6 text-center print:hidden">
            <Link href="/shop" className="px-7 py-3 rounded-full btn-gold-shimmer text-xs uppercase tracking-wider">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-heading text-3xl gold-gradient-text mb-6">Secure Checkout</h1>
      <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-heading text-lg text-[#F0D9A8]">Delivery & Contact Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Full Name *"
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
            />
            <input
              required
              placeholder="Mobile Number *"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
            />
          </div>
          <input
            type="email"
            required
            placeholder="Email for GST Invoice *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
          />
          <textarea
            required
            rows={2}
            placeholder="Full Delivery Address *"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              maxLength={6}
              placeholder="6-Digit Pincode *"
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
            />
            <input
              placeholder="Personalised Gift Note (Optional)"
              value={form.giftMessage}
              onChange={(e) => setForm({ ...form, giftMessage: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
            />
          </div>

          <h3 className="font-heading text-sm text-[#F0D9A8] pt-2">Payment Method</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {[
              { id: "RAZORPAY_UPI", label: "Razorpay UPI / GPay" },
              { id: "RAZORPAY_CARD", label: "Cards / Netbanking / EMI" },
              { id: "COD", label: "Cash on Delivery" },
            ].map((pm) => (
              <button
                type="button"
                key={pm.id}
                onClick={() => setForm({ ...form, paymentMethod: pm.id as typeof form.paymentMethod })}
                className={`p-3 rounded-xl border text-left transition ${
                  form.paymentMethod === pm.id
                    ? "border-[#F0D9A8] bg-[#D4B483]/15 text-[#F0D9A8]"
                    : "border-[#D4B483]/25 text-[#A9B1BD]"
                }`}
              >
                <CreditCard className="w-4 h-4 mb-1" />
                {pm.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 glass-card rounded-2xl p-6 space-y-4 h-fit">
          <h2 className="font-heading text-lg text-[#F0D9A8]">Order Summary</h2>
          <div className="flex gap-2">
            <input
              placeholder="Coupon (SVROYAL1500)"
              value={form.coupon}
              onChange={(e) => setForm({ ...form, coupon: e.target.value })}
              className="flex-1 px-3 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-xs text-[#F5EFE6]"
            />
            <button type="button" onClick={applyCoupon} className="px-4 py-2 rounded-xl btn-outline-gold text-xs">
              Apply
            </button>
          </div>
          <div className="text-xs space-y-1.5 pt-2 border-t border-[#D4B483]/20">
            <div className="flex justify-between">
              <span className="text-[#A9B1BD]">Items ({cart.length})</span>
              <span>{formatINR(subtotalWithGst)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>Welcome Privilege Discount</span>
                <span>-{formatINR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-[#D4B483]/20 font-heading text-lg text-[#F0D9A8]">
              <span>Payable Total</span>
              <span>{formatINR(finalTotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={cart.length === 0}
            className="w-full py-4 rounded-xl btn-gold-shimmer text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <ShieldCheck className="w-4 h-4" /> Complete Insured Order
          </button>
        </div>
      </form>
    </div>
  );
}
