import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { ServiceDetailClient } from "@/components/ServiceDetailClient";
import { JsonLd } from "@/components/JsonLd";
import {
  buildPageMetadata,
  buildServiceSchema,
  buildFaqSchema,
  buildBreadcrumbSchema,
  SERVICE_PRICING_MAP,
} from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  const pricing = SERVICE_PRICING_MAP[service.slug];
  return buildPageMetadata({
    title: `${service.title} Services in India`,
    description: `${service.summary}${pricing ? ` Typical project investment: ${pricing.range} (${pricing.timeline}).` : ""}`,
    path: `/services/${service.slug}`,
    image: service.image,
    keywords: [service.title, ...service.techStack.slice(0, 5)],
  });
}

export default async function IndividualServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          buildServiceSchema(service),
          buildFaqSchema(service.faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <ServiceDetailClient service={service} />
    </>
  );
}
