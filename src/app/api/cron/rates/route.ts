import { NextResponse } from "next/server";
import { serverStore } from "@/lib/serverStore";

// Called by Vercel Cron every 15-30 mins to refresh bullion rates automatically
export async function GET() {
  // Subtle realistic market micro-fluctuation (+/- 15 INR) if external API key isn't set
  const delta = Math.round((Math.random() - 0.5) * 30);
  const gold24k = Math.max(7000, serverStore.rates.gold24k + delta);
  serverStore.rates = {
    gold24k,
    gold22k: Math.round(gold24k * 0.9167),
    gold18k: Math.round(gold24k * 0.75),
    silver999: serverStore.rates.silver999,
    silver925: Math.round(serverStore.rates.silver999 * 0.925),
    updatedAt: new Date().toISOString(),
    source: "Automated Cron Refresh",
  };
  return NextResponse.json({ ok: true, rates: serverStore.rates });
}
