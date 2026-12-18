import React from "react";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  buildPageMetadata,
  buildBreadcrumbSchema,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us — Start a Game, VR, Web, App or UI/UX Project",
  description:
    "Contact Interactive Warriors Studio Private Limited at A507, 5th Floor, The Landmark, Kudasan, Gandhinagar, Gujarat 382419, India. Call (+91) 787 434 8171 or email interactivewarriors@gmail.com.",
  path: "/contact",
  image: "/images/hero-warrior.jpg",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Interactive Warriors Studio",
            url: `${SITE_URL}/contact`,
          },
        ]}
      />
      {children}
    </>
  );
}
