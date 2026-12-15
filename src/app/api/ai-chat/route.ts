import { NextRequest, NextResponse } from "next/server";
import { serverStore } from "@/lib/serverStore";
import { formatINR } from "@/lib/pricing";

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    const text = String(message || "").toLowerCase();
    const r = serverStore.rates;

    let reply =
      "Namaste! At S. V. Jewellers, we craft bespoke Diamond, 22K BIS Gold, Rose Gold, 925 Silver & Gemstone jewellery. How may I assist you today?";

    if (text.includes("rate") || text.includes("gold") || text.includes("silver") || text.includes("price")) {
      reply = `Today's live bullion rates at S. V. Jewellers: 24K Gold is ${formatINR(r.gold24k)}/g, 22K BIS 916 Gold is ${formatINR(r.gold22k)}/g, 18K Gold is ${formatINR(r.gold18k)}/g, and Silver 999 is ${formatINR(r.silver999)}/g.`;
    } else if (text.includes("custom") || text.includes("design") || text.includes("bespoke")) {
      reply =
        "You can customise any ring, necklace, bangle, or gemstone setting on our Custom Order page! Share your idea or sketch, receive a 3D CAD preview within 24 hours, and get an instant quotation number.";
    } else if (text.includes("hallmark") || text.includes("certif") || text.includes("bis") || text.includes("igi")) {
      reply =
        "Every gold piece at S. V. Jewellers carries a BIS 916/750 HUID hallmark, and all natural diamonds & precious gemstones include IGI/GIA/GII lab certificates with 100% lifetime exchange value.";
    } else if (text.includes("delivery") || text.includes("ship") || text.includes("cod")) {
      reply =
        "We offer free 100% insured pan-India delivery within 2–7 days! Cash on Delivery (COD), UPI, Cards, Netbanking & EMI via Razorpay are all supported.";
    } else if (text.includes("gift") || text.includes("wedding") || text.includes("ring")) {
      reply =
        "For gifting & milestones, explore our Maharani Solitaire Diamond Ring, 999 Pure Silver Laxmi-Ganesh Idol, or try our 30-second AI Jewellery Finder Quiz at /quiz!";
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: "Please reach our concierge on WhatsApp at +91 98254 89873." });
  }
}
