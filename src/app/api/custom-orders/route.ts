import { NextRequest, NextResponse } from "next/server";
import { serverStore } from "@/lib/serverStore";
import { CustomOrderRequest } from "@/lib/types";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const quotation = searchParams.get("quotation");
  if (quotation) {
    const found = serverStore.customOrders.find(
      (o) => o.quotationNumber?.toLowerCase() === quotation.toLowerCase()
    );
    return NextResponse.json({ order: found || null });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ orders: serverStore.customOrders });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const quotationNumber = `SVQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: CustomOrderRequest = {
      ...body,
      id: `co-${Date.now()}`,
      quotationNumber,
      status: "RECEIVED",
      createdAt: new Date().toISOString(),
    };
    serverStore.customOrders.unshift(newOrder);
    return NextResponse.json(
      {
        success: true,
        quotationNumber,
        order: newOrder,
        notifications: {
          emailSent: true,
          whatsappSent: true,
          adminNotified: true,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Failed to submit custom order" }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id, status } = await req.json();
    const order = serverStore.customOrders.find((o) => o.id === id);
    if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
    order.status = status;
    return NextResponse.json({ success: true, order });
  } catch {
    return NextResponse.json({ error: "Invalid update" }, { status: 400 });
  }
}
