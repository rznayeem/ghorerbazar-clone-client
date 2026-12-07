import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ghorer Bazar — Safe & Organic Food Across Bangladesh",
  description:
    "A leading e-commerce platform committed to delivering safe, healthy, and organic food products across Bangladesh.",
  icons: {
    icon: "/media/logos/MjzG16661781331601.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={openSans.variable}>
      <body className="font-sans antialiased bg-canvas text-body min-h-screen">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
