import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Services — Game, AR/VR, Web, Mobile App, UI/UX & AI Development",
  description:
    "Explore 9 dedicated service practices from Interactive Warriors Studio: Game Development (Unity/Unreal), AR/VR Walkthroughs, Next.js Web Dev, Flutter Mobile Apps, UI/UX & 2D/3D Art, AI Agents, Video Animation, Cyber Security & IT Consulting — with transparent INR pricing.",
  path: "/services",
  image: "/images/portfolio-vr.jpg",
  keywords: [
    "Game Development Services India",
    "VR Walkthrough Services Gujarat",
    "Next.js Web Development Agency",
    "Flutter App Development India",
    "AI Agent Development Studio",
  ],
});

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
