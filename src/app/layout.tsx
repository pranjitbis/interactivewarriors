import type { Metadata } from "next";
import { Russo_One, Chakra_Petch } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { MotionRoot } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const russoOne = Russo_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-russo",
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-chakra",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Interactive Warriors Studio | Futuristic Metaverse, VR/AR, Games & UI/UX",
    template: "%s | Interactive Warriors Studio",
  },
  description:
    "Interactive Warriors Studio Pvt. Ltd. — Futuristic Metaverse & VR/AR Creative Technology Studio crafting Games, VR Walkthroughs, Web & Mobile Platforms, UI/UX Design Systems, and 8K Digital Artwork.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${russoOne.variable} ${chakraPetch.variable} dark`}>
      <body className="min-h-screen bg-[#0F0F23] text-[#E2E8F0] antialiased">
        <MotionRoot>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            <main className="min-h-[calc(100vh-80px)]">{children}</main>
            <Footer />
          </CartProvider>
        </MotionRoot>
      </body>
    </html>
  );
}
