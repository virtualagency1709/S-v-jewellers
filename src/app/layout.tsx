import type { Metadata } from "next";
import { Cinzel, Poppins, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LuxuryLoader } from "@/components/LuxuryLoader";
import { QuickViewModal } from "@/components/QuickViewModal";
import { FloatingActions } from "@/components/FloatingActions";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "S. V. Jewellers | Customise Premium Jewellery As Per Your Choice",
  description:
    "Luxury bespoke Indian jewellery — Real Diamond Jewellery, 22K BIS Hallmarked Gold, C.Z., 18K Rose Gold, 925 Sterling Silver, Silver Articles & Certified Precious Stones.",
  icons: {
    icon: "/images/sv-logo.jpg",
    apple: "/images/sv-logo.jpg",
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "S. V. Jewellers | Bespoke Luxury Jewellery India",
    description: "Customise Premium Jewellery As Per Your Choice — Certified Diamonds, 22K Gold & 925 Silver.",
    images: ["/images/sv-logo.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="navy"
      className={`${cinzel.variable} ${poppins.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StoreProvider>
          <LuxuryLoader />
          <Header />
          <main className="flex-1 pt-[88px] sm:pt-[104px]">{children}</main>
          <Footer />
          <QuickViewModal />
          <FloatingActions />
        </StoreProvider>
      </body>
    </html>
  );
}
