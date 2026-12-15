import { NextRequest, NextResponse } from "next/server";
import { serverStore } from "@/lib/serverStore";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const q = searchParams.get("q")?.toLowerCase();

  let list = serverStore.products;
  if (category) {
    list = list.filter((p) => p.category === category);
  }
  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
    );
  }
  return NextResponse.json({ products: list, total: list.length });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const newProduct = {
      ...body,
      id: `sv-custom-${Date.now()}`,
      slug:
        body.slug ||
        `${String(body.name || "jewellery")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`,
      images: body.images?.length
        ? body.images
        : ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80"],
      rating: 5.0,
      reviewCount: 0,
    };
    serverStore.products.unshift(newProduct);
    return NextResponse.json({ success: true, product: newProduct }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create product" }, { status: 400 });
  }
}
