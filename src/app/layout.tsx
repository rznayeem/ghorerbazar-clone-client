import type { Metadata } from "next";
import { Hind_Siliguri, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { getBootstrapData } from "@/lib/data/storefront";
import { getSiteUrl } from "@/lib/api-url";
import { BRAND } from "@/lib/brand";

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
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${BRAND.name} (${BRAND.bengaliName}) — Pure Traditional Taste & Organic Food`,
    template: `%s | ${BRAND.name} (${BRAND.bengaliName})`,
  },
  description:
    "Adi Swad (আদি স্বাদ) delivers 100% pure, lab-tested traditional organic food — raw Sundarban & Kalojira honey, wood-pressed mustard oil, pure desi cow ghee, dates & spices across Bangladesh.",
  keywords: [
    "Adi Swad",
    "আদি স্বাদ",
    "Pure Honey Bangladesh",
    "Sundarban Honey BD",
    "Wood Pressed Mustard Oil",
    "Pure Desi Cow Ghee Bangladesh",
    "Organic Food Online BD",
  ],
  icons: {
    icon: BRAND.logos.favicon,
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: `${BRAND.name} (${BRAND.bengaliName})`,
    title: `${BRAND.name} (${BRAND.bengaliName}) — Pure Traditional Taste & Organic Food`,
    description: BRAND.aboutText,
    images: [{ url: "/media/banners/adi-swad-hero-main-1000x400.jpg" }],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Cached at edge/server via Next.js 16 `'use cache'` (`storefront` profile) — eliminates client bootstrap waterfall
  const initialBootstrap = await getBootstrapData();

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} ${hindSiliguri.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-canvas text-body min-h-screen" suppressHydrationWarning>
        <StoreProvider initialBootstrap={initialBootstrap}>
          {children}
          <Toaster richColors position="top-right" closeButton />
        </StoreProvider>
      </body>
    </html>
  );
}
