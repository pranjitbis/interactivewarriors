import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Portfolio — Web, Mobile App, Game & VR Case Studies",
  description:
    "Verified production case studies by Interactive Warriors Studio across Web platforms (99/100 Lighthouse), Flutter mobile apps (+52% checkout lift), 60 FPS Unity/Unreal games, and 90Hz architectural & safety VR walkthroughs.",
  path: "/portfolio",
  image: "/images/portfolio-game.jpg",
  keywords: [
    "VR walkthrough portfolio India",
    "Unity game portfolio",
    "Next.js SaaS case study",
    "Flutter mobile app portfolio",
  ],
});

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
