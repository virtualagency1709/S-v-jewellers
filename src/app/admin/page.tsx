"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Package, Sparkles, ShoppingBag, Download, Shield } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/pricing";
import { PRODUCTS } from "@/data/products";
import { CustomOrderRequest } from "@/lib/types";
import { OrderRecord } from "@/lib/serverStore";

export default function AdminDashboardPage() {
  const { rates, refreshRates, showToast } = useStore();
  const [role, setRole] = useState<"Owner" | "Manager" | "Staff">("Owner");
  const [tab, setTab] = useState<"overview" | "rates" | "orders" | "custom" | "products">("overview");

  const [rateForm, setRateForm] = useState({
    gold24k: rates.gold24k,
    gold22k: rates.gold22k,
    gold18k: rates.gold18k,
    silver999: rates.silver999,
    silver925: rates.silver925,
  });

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [customOrders, setCustomOrders] = useState<CustomOrderRequest[]>([]);

  useEffect(() => {
    setRateForm({
      gold24k: rates.gold24k,
      gold22k: rates.gold22k,
      gold18k: rates.gold18k,
      silver999: rates.silver999,
      silver925: rates.silver925,
    });
  }, [rates]);

  const loadData = async () => {
    const [oRes, cRes] = await Promise.all([fetch("/api/orders"), fetch("/api/custom-orders")]);
    if (oRes.ok) {
      const d = await oRes.json();
      setOrders(d.orders || []);
    }
    if (cRes.ok) {
      const d = await cRes.json();
      setCustomOrders(d.orders || []);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRateOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/rates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...rateForm, source: `${role} Manual Override` }),
    });
    if (res.ok) {
      await refreshRates();
      showToast("Live gold & silver rates updated across all 40+ products!");
    }
  };

  const updateOrderStatus = async (id: string, status: string) => {
    await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    loadData();
    showToast("Order status updated");
  };

  const updateCustomStatus = async (id: string, status: string) => {
    await fetch("/api/custom-orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    loadData();
    showToast("Custom order stage updated");
  };

  const exportCsv = () => {
    const rows = ["SKU,Name,Category,Purity,Weight(g),Stock"];
    PRODUCTS.forEach((p) => rows.push(`${p.sku},"${p.name}",${p.categoryLabel},${p.purity},${p.weightGrams},${p.stockCount}`));
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sv-jewellers-inventory.csv";
    a.click();
  };

  const totalRevenue = orders.reduce((s, o) => s + o.totalAmount, 0);
  const lowStock = PRODUCTS.filter((p) => p.stockCount <= 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4B483]">
            S. V. Jewellers Command Center
          </span>
          <h1 className="font-heading text-3xl gold-gradient-text">Admin Dashboard</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl glass-card text-xs">
            <Shield className="w-4 h-4 text-[#D4B483]" />
            <span>Role:</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as typeof role)}
              className="bg-transparent text-[#F0D9A8] font-semibold focus:outline-none"
            >
              <option value="Owner" className="bg-[#11171F]">Owner</option>
              <option value="Manager" className="bg-[#11171F]">Manager</option>
              <option value="Staff" className="bg-[#11171F]">Staff</option>
            </select>
          </div>
          <button onClick={exportCsv} className="px-4 py-2 rounded-xl btn-outline-gold text-xs flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {[
          { id: "overview", label: "Overview" },
          { id: "rates", label: "Live Rate Override" },
          { id: "orders", label: `Orders (${orders.length})` },
          { id: "custom", label: `Custom Orders (${customOrders.length})` },
          { id: "products", label: `Catalog (${PRODUCTS.length})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider transition ${
              tab === t.id ? "btn-gold-shimmer" : "glass-card text-[#A9B1BD] hover:text-[#F5EFE6]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: TrendingUp, label: "Total Revenue", val: formatINR(totalRevenue) },
              { icon: ShoppingBag, label: "Active Orders", val: String(orders.length) },
              { icon: Sparkles, label: "Custom Quotations", val: String(customOrders.length) },
              { icon: Package, label: "Low Stock Alerts (≤4)", val: String(lowStock.length) },
            ].map((kpi) => (
              <div key={kpi.label} className="glass-card rounded-2xl p-5">
                <kpi.icon className="w-5 h-5 text-[#D4B483] mb-2" />
                <span className="text-xs text-[#A9B1BD] block">{kpi.label}</span>
                <span className="font-heading text-2xl font-bold gold-gradient-text">{kpi.val}</span>
              </div>
            ))}
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-heading text-lg text-[#F0D9A8] mb-3">Low Stock Alerts</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {lowStock.map((p) => (
                <div key={p.id} className="p-3 rounded-xl bg-[#11171F]/70 border border-amber-500/30 flex justify-between">
                  <span className="truncate pr-2">{p.name}</span>
                  <span className="text-amber-400 font-semibold shrink-0">{p.stockCount} left</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "rates" && (
        <form onSubmit={handleRateOverride} className="glass-card rounded-2xl p-6 max-w-2xl space-y-4">
          <h2 className="font-heading text-lg text-[#F0D9A8]">Manual Bullion Rate Override (INR ₹ / gram)</h2>
          <p className="text-xs text-[#A9B1BD]">
            Updating rates here automatically recalculates prices across all products in real time.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            {[
              { key: "gold24k", label: "24K Gold" },
              { key: "gold22k", label: "22K Gold" },
              { key: "gold18k", label: "18K Gold" },
              { key: "silver999", label: "Silver 999" },
              { key: "silver925", label: "Silver 925" },
            ].map((f) => (
              <div key={f.key}>
                <label className="text-[#A9B1BD] block mb-1">{f.label}</label>
                <input
                  type="number"
                  value={rateForm[f.key as keyof typeof rateForm]}
                  onChange={(e) => setRateForm({ ...rateForm, [f.key]: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl bg-[#11171F] border border-[#D4B483]/30 text-[#F5EFE6]"
                />
              </div>
            ))}
          </div>
          <button type="submit" className="px-6 py-3 rounded-xl btn-gold-shimmer text-xs uppercase tracking-wider">
            Publish Live Rates
          </button>
        </form>
      )}

      {tab === "orders" && (
        <div className="glass-card rounded-2xl p-6 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#D4B483]/20 text-[#D4B483]">
                <th className="py-3 pr-4">Order #</th>
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 pr-4">Payment</th>
                <th className="py-3 pr-4">Total</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-[#D4B483]/10">
                  <td className="py-3 pr-4 font-semibold text-[#F0D9A8]">{o.orderNumber}</td>
                  <td className="py-3 pr-4">{o.customerName}</td>
                  <td className="py-3 pr-4">{o.paymentMethod}</td>
                  <td className="py-3 pr-4">{formatINR(o.totalAmount)}</td>
                  <td className="py-3">
                    <select
                      value={o.status}
                      onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                      className="px-2.5 py-1 rounded-lg bg-[#11171F] border border-[#D4B483]/30 text-[#F5EFE6]"
                    >
                      {["CONFIRMED", "IN_MAKING", "QUALITY_CHECK", "SHIPPED", "DELIVERED"].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "custom" && (
        <div className="glass-card rounded-2xl p-6 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#D4B483]/20 text-[#D4B483]">
                <th className="py-3 pr-4">Quotation #</th>
                <th className="py-3 pr-4">Client</th>
                <th className="py-3 pr-4">Design</th>
                <th className="py-3 pr-4">Budget</th>
                <th className="py-3">Stage</th>
              </tr>
            </thead>
            <tbody>
              {customOrders.map((c) => (
                <tr key={c.id} className="border-b border-[#D4B483]/10">
                  <td className="py-3 pr-4 font-semibold text-[#F0D9A8]">{c.quotationNumber}</td>
                  <td className="py-3 pr-4">{c.customerName} ({c.phone})</td>
                  <td className="py-3 pr-4">{c.jewelleryType} • {c.metal}</td>
                  <td className="py-3 pr-4">{formatINR(c.budgetInr)}</td>
                  <td className="py-3">
                    <select
                      value={c.status || "RECEIVED"}
                      onChange={(e) => c.id && updateCustomStatus(c.id, e.target.value)}
                      className="px-2.5 py-1 rounded-lg bg-[#11171F] border border-[#D4B483]/30 text-[#F5EFE6]"
                    >
                      {["RECEIVED", "DESIGN_APPROVED", "IN_MAKING", "QUALITY_CHECK", "SHIPPED"].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "products" && (
        <div className="glass-card rounded-2xl p-6 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#D4B483]/20 text-[#D4B483]">
                <th className="py-3 pr-4">SKU</th>
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">Category</th>
                <th className="py-3 pr-4">Purity</th>
                <th className="py-3 pr-4">Weight</th>
                <th className="py-3">Stock</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map((p) => (
                <tr key={p.id} className="border-b border-[#D4B483]/10">
                  <td className="py-2.5 pr-4 text-[#F0D9A8]">{p.sku}</td>
                  <td className="py-2.5 pr-4">{p.name}</td>
                  <td className="py-2.5 pr-4 text-[#A9B1BD]">{p.categoryLabel}</td>
                  <td className="py-2.5 pr-4">{p.purity}</td>
                  <td className="py-2.5 pr-4">{p.weightGrams}g</td>
                  <td className="py-2.5">{p.stockCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
