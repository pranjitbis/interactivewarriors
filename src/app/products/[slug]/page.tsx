import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, getProductBySlug, formatINR } from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { JsonLd } from "@/components/JsonLd";
import {
  buildPageMetadata,
  buildProductSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return buildPageMetadata({
    title: product.title,
    description: `${product.subtitle}. Personal license ${formatINR(product.pricePersonal)}, Commercial Studio license ${formatINR(product.priceCommercial)}. Rated ${product.rating.toFixed(1)}/5 by ${product.reviewCount} creators.`,
    path: `/products/${product.slug}`,
    image: product.image,
    keywords: [product.category, ...product.formats],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          buildProductSchema(product),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our Products", path: "/products" },
            { name: product.title, path: `/products/${product.slug}` },
          ]),
        ]}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
