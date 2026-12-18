import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Products — UI/UX Design Systems, Game HUDs & 8K Digital Artwork",
  description:
    "Buy commercial Figma UI/UX design systems (₹1,799–₹6,499), Unity & Unreal tactical Game HUD kits, spatial VR UI kits, and 8K collector digital artwork with 3D VR inspection and instant download.",
  path: "/products",
  image: "/images/product-uiux-kit.jpg",
  keywords: [
    "buy Figma UI UX design system",
    "dark mode SaaS UI kit India",
    "Unity Unreal game HUD kit",
    "8K cyberpunk digital artwork print",
  ],
});

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
