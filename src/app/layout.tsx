import type { Metadata } from "next";
import { Hind_Siliguri, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adi Swad (আদি স্বাদ) — Pure Traditional Taste & Organic Food",
  description:
    "Adi Swad (আদি স্বাদ) delivers 100% pure, lab-tested traditional organic food — raw honey, wood-pressed mustard oil, pure cow ghee, spices & dates across Bangladesh.",
  icons: {
    icon: "/media/logos/adi-swad-favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} ${hindSiliguri.variable}`}
    >
      <body className="font-sans antialiased bg-canvas text-body min-h-screen">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
