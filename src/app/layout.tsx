import type { Metadata } from "next";
import { Russo_One, Chakra_Petch } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { MotionRoot } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/lib/seo";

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
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Interactive Warriors Studio | Game, VR/AR, Web, App & Digital Art Studio",
    template: "%s | Interactive Warriors Studio",
  },
  description:
    "Interactive Warriors Studio Private Limited (Gandhinagar, Gujarat, India) builds Unity & Unreal games, 90Hz AR/VR walkthroughs, Next.js web apps, Flutter mobile apps, AI agents, and sells commercial UI/UX design kits & 8K digital artwork.",
  keywords: [
    "Interactive Warriors Studio",
    "Game Development Company India",
    "AR VR Walkthrough Studio Gujarat",
    "Next.js Web Development Studio",
    "Flutter Mobile App Development",
    "UI UX Design Systems Store",
    "8K Cyberpunk Digital Artwork",
    "Gandhinagar Creative Tech Studio",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Interactive Warriors Studio",
    title:
      "Interactive Warriors Studio | Game, VR/AR, Web, App & Digital Art Studio",
    description:
      "Creative technology studio crafting Unity & Unreal games, spatial AR/VR walkthroughs, Next.js web platforms, mobile apps, and selling commercial UI/UX kits & 8K digital art.",
    images: [
      {
        url: `${SITE_URL}/images/hero-warrior.jpg`,
        width: 1200,
        height: 675,
        alt: "Interactive Warriors Studio — Futuristic Metaverse, VR/AR & Game Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interactive Warriors Studio | We Make It Real",
    description:
      "Unity & Unreal games, 90Hz AR/VR walkthroughs, Next.js web apps, mobile apps, and commercial UI/UX kits & 8K digital artwork.",
    images: [`${SITE_URL}/images/hero-warrior.jpg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${russoOne.variable} ${chakraPetch.variable} dark`}
    >
      <body className="min-h-screen bg-[#0F0F23] text-[#E2E8F0] antialiased">
        <JsonLd
          data={[
            buildOrganizationSchema(),
            buildWebsiteSchema(),
          ]}
        />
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
