"use client";

import React from "react";
import Link from "next/link";
import { Star, ShoppingCart, Rotate3d, Layers } from "lucide-react";
import { ProductItem, formatINR } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Tilt3DCard } from "./MotionPrimitives";

export function ProductCard({ product }: { product: ProductItem }) {
  const { addToCart } = useCart();
  const discountPct = Math.round(
    ((product.originalPricePersonal - product.pricePersonal) /
      product.originalPricePersonal) *
      100
  );

  return (
    <Tilt3DCard intensity={7}>
      <article className="glass-hud hud-corner-brackets neon-ring-hover group flex h-full flex-col overflow-hidden rounded-2xl">
        {/* 3D Thumbnail Viewport */}
        <Link
          href={`/products/${product.slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden bg-[#090917]"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1C35] via-transparent to-transparent opacity-70" />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {discountPct > 0 && (
              <span className="rounded-md bg-[#F43F5E] px-2 py-0.5 font-display text-[11px] tracking-wider text-white uppercase shadow-[0_0_12px_rgba(244,63,94,0.5)]">
                {discountPct}% OFF
              </span>
            )}
            {product.badge && (
              <span className="rounded-md border border-[#A78BFA]/45 bg-[#0F0F23]/80 px-2 py-0.5 font-display text-[10px] tracking-wider text-[#22D3EE] uppercase backdrop-blur-md">
                {product.badge}
              </span>
            )}
          </div>

          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-[#7C3AED]/50 bg-[#0F0F23]/85 px-2 py-0.5 text-[10px] font-bold text-[#22D3EE] uppercase backdrop-blur-md">
            <Rotate3d className="h-3 w-3" aria-hidden="true" />
            <span>3D Inspect</span>
          </span>
        </Link>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider text-[#A78BFA] uppercase">
              <Layers className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-[#CBD5E1]">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-[#94A3B8]">({product.reviewCount})</span>
            </span>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="mt-2.5 line-clamp-2 font-display text-lg leading-snug text-white transition-colors group-hover:text-[#22D3EE]"
          >
            {product.title}
          </Link>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#94A3B8]">
            {product.subtitle}
          </p>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {product.formats.slice(0, 3).map((fmt) => (
              <span
                key={fmt}
                className="rounded-md border border-[#7C3AED]/35 bg-[#0F0F23]/75 px-2 py-0.5 text-[11px] font-medium text-[#CBD5E1]"
              >
                {fmt}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-5">
            <div className="flex items-baseline justify-between border-t border-[#7C3AED]/30 pt-4">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl text-white">
                  {formatINR(product.pricePersonal)}
                </span>
                <span className="text-xs text-[#94A3B8] line-through">
                  {formatINR(product.originalPricePersonal)}
                </span>
              </div>
              <span className="text-[11px] text-[#94A3B8]">Personal / Studio</span>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <Link
                href={`/products/${product.slug}`}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#7C3AED]/55 bg-[#0F0F23]/80 px-3 text-xs font-semibold text-white transition-all hover:border-[#22D3EE] hover:text-[#22D3EE]"
              >
                <Rotate3d className="h-3.5 w-3.5" aria-hidden="true" />
                <span>3D View</span>
              </Link>
              <button
                type="button"
                onClick={() => addToCart(product, "personal")}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-3 font-display text-[11px] tracking-[0.08em] text-white uppercase transition-all hover:brightness-110 cursor-pointer"
              >
                <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
}
