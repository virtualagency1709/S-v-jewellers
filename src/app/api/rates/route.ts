import { NextRequest, NextResponse } from "next/server";
import { serverStore } from "@/lib/serverStore";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function GET() {
  return NextResponse.json(serverStore.rates);
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const gold24k = Number(body.gold24k ?? serverStore.rates.gold24k);
    const gold22k = Number(body.gold22k ?? Math.round(gold24k * 0.9167));
    const gold18k = Number(body.gold18k ?? Math.round(gold24k * 0.75));
    const silver999 = Number(body.silver999 ?? serverStore.rates.silver999);
    const silver925 = Number(body.silver925 ?? Math.round(silver999 * 0.925));

    serverStore.rates = {
      gold24k,
      gold22k,
      gold18k,
      silver999,
      silver925,
      updatedAt: new Date().toISOString(),
      source: body.source || "Admin Manual Override",
    };

    return NextResponse.json({ success: true, rates: serverStore.rates });
  } catch {
    return NextResponse.json({ error: "Invalid rate payload" }, { status: 400 });
  }
}
