import { NextRequest, NextResponse } from "next/server";
import { serverStore, OrderRecord } from "@/lib/serverStore";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ orders: serverStore.orders });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const orderNumber = `SV-ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const invoiceNumber = `SV-INV-2026-${String(serverStore.orders.length + 1).padStart(3, "0")}`;

    const newOrder: OrderRecord = {
      id: `ord-${Date.now()}`,
      orderNumber,
      invoiceNumber,
      customerName: body.customerName,
      phone: body.phone,
      email: body.email,
      address: body.address,
      pincode: body.pincode,
      paymentMethod: body.paymentMethod || "RAZORPAY_UPI",
      subtotal: body.subtotal,
      gstAmount: body.gstAmount,
      discount: body.discount || 0,
      totalAmount: body.totalAmount,
      status: "CONFIRMED",
      items: body.items || [],
      createdAt: new Date().toISOString(),
    };

    serverStore.orders.unshift(newOrder);
    return NextResponse.json({ success: true, order: newOrder }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to place order" }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id, status } = await req.json();
    const order = serverStore.orders.find((o) => o.id === id);
    if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
    order.status = status;
    return NextResponse.json({ success: true, order });
  } catch {
    return NextResponse.json({ error: "Failed to update order" }, { status: 400 });
  }
}
