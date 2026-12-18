import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PORTFOLIO_PROJECTS, getPortfolioBySlug } from "@/data/portfolio";
import { PortfolioDetailClient } from "@/components/PortfolioDetailClient";
import { JsonLd } from "@/components/JsonLd";
import {
  buildPageMetadata,
  buildPortfolioSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return buildPageMetadata({
    title: `${project.title} — ${project.category} Case Study`,
    description: `${project.summary} Result: ${project.impactMetric} ${project.impactLabel}. Built with ${project.techStack.slice(0, 4).join(", ")}.`,
    path: `/portfolio/${project.slug}`,
    image: project.image,
    keywords: [project.category, ...project.techStack.slice(0, 4)],
  });
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          buildPortfolioSchema(project),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our Portfolio", path: "/portfolio" },
            { name: project.title, path: `/portfolio/${project.slug}` },
          ]),
        ]}
      />
      <PortfolioDetailClient project={project} />
    </>
  );
}
