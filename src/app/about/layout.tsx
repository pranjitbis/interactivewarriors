import React from "react";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  buildPageMetadata,
  buildBreadcrumbSchema,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us — Interactive Warriors Studio Private Limited (Gandhinagar)",
  description:
    "Meet Interactive Warriors Studio Private Limited, a multidisciplinary creative technology studio in Kudasan, Gandhinagar, Gujarat building games, AR/VR experiences, web & mobile apps, and digital art.",
  path: "/about",
  image: "/images/about-vr.jpg",
});

export default function AboutLayout({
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
            { name: "About Us", path: "/about" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About Interactive Warriors Studio Private Limited",
            url: `${SITE_URL}/about`,
          },
        ]}
      />
      {children}
    </>
  );
}
