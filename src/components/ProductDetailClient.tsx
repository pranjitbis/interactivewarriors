"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Zap,
  CheckCircle2,
  FileArchive,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ProductItem, PRODUCTS, formatINR } from "@/data/products";
import { useCart, LicenseType } from "@/context/CartContext";
import { ProductCard } from "./ProductCard";
import { VRProductInspector } from "./VRProductInspector";
import { STUDIO_EASE } from "./MotionPrimitives";

export function ProductDetailClient({ product }: { product: ProductItem }) {
  const { addToCart, openCart } = useCart();
  const [activeImage, setActiveImage] = useState(product.gallery[0]);
  const [license, setLicense] = useState<LicenseType>("personal");

  const activePrice =
    license === "commercial" ? product.priceCommercial : product.pricePersonal;
  const activeOriginal =
    license === "commercial"
      ? product.originalPriceCommercial
      : product.originalPricePersonal;
  const discountPct = Math.round(
    ((activeOriginal - activePrice) / activeOriginal) * 100
  );

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, license);
    openCart();
  };

  return (
    <div className="bg-[#0F0F23]">
      <section className="bg-metaverse-glow border-b border-[#4C1D95]/50 py-12 lg:py-16">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#CBD5E1] uppercase transition-colors hover:text-[#22D3EE]"
          >
            <ArrowLeft className="h-4 w-4 text-[#22D3EE]" />
            <span>Back to 3D Digital Store</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Interactive 3D Rotate & VR Demo Stage */}
            <div className="lg:col-span-7">
              <VRProductInspector product={product} activeImage={activeImage} />

              {/* Gallery Thumbnails */}
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {product.gallery.map((img, i) => {
                  const selected = activeImage === img;
                  return (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActiveImage(img)}
                      className={`relative aspect-[16/10] overflow-hidden rounded-xl border transition-all cursor-pointer ${
                        selected
                          ? "border-[#22D3EE] ring-2 ring-[#22D3EE]/40"
                          : "border-[#7C3AED]/40 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.title} preview ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Technical Specs */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "Version", value: product.version },
                  { label: "Archive Size", value: product.fileSize },
                  { label: "Resolution", value: product.resolution },
                  { label: "Delivery", value: "Instant Digital" },
                ].map((spec) => (
                  <div key={spec.label} className="glass-hud rounded-xl p-4">
                    <div className="text-[11px] font-semibold tracking-wider text-[#A78BFA] uppercase">
                      {spec.label}
                    </div>
                    <div className="mt-1 font-display text-sm text-white">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Purchase & License HUD */}
            <div className="lg:col-span-5">
              <div className="glass-hud-strong hud-corner-brackets rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#7C3AED]/55 bg-[#7C3AED]/20 px-2.5 py-1 text-xs font-bold tracking-wider text-[#22D3EE] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    {product.category}
                  </span>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1]">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-white">
                      {product.rating.toFixed(1)}
                    </span>
                    <span className="text-[#94A3B8]">
                      ({product.reviewCount} verified)
                    </span>
                  </div>
                </div>

                <h1 className="mt-4 font-display text-2xl leading-tight text-white uppercase sm:text-3xl">
                  {product.title}
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                  {product.description}
                </p>

                {/* License Selector */}
                <div className="mt-6">
                  <label className="text-xs font-bold tracking-[0.18em] text-[#A78BFA] uppercase">
                    Select License Tier
                  </label>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setLicense("personal")}
                      className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer ${
                        license === "personal"
                          ? "border-[#22D3EE] bg-[#7C3AED]/25 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                          : "border-[#7C3AED]/35 bg-[#0F0F23]/75 hover:border-[#A78BFA]"
                      }`}
                    >
                      <span className="font-display text-sm text-white uppercase">
                        Personal / Indie
                      </span>
                      <span className="mt-0.5 text-[11px] text-[#94A3B8]">
                        1 creator, personal &amp; portfolio builds
                      </span>
                      <span className="mt-2 font-display text-xl text-[#22D3EE]">
                        {formatINR(product.pricePersonal)}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setLicense("commercial")}
                      className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer ${
                        license === "commercial"
                          ? "border-[#F43F5E] bg-[#F43F5E]/20 shadow-[0_0_20px_rgba(244,63,94,0.25)]"
                          : "border-[#7C3AED]/35 bg-[#0F0F23]/75 hover:border-[#A78BFA]"
                      }`}
                    >
                      <span className="font-display text-sm text-white uppercase">
                        Commercial Studio
                      </span>
                      <span className="mt-0.5 text-[11px] text-[#94A3B8]">
                        Unlimited client &amp; commercial shipping
                      </span>
                      <span className="mt-2 font-display text-xl text-[#F43F5E]">
                        {formatINR(product.priceCommercial)}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="mt-6 flex items-baseline gap-3 border-t border-[#7C3AED]/35 pt-5">
                  <span className="font-display text-4xl text-white">
                    {formatINR(activePrice)}
                  </span>
                  <span className="text-base text-[#94A3B8] line-through">
                    {formatINR(activeOriginal)}
                  </span>
                  <span className="rounded-md bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
                    Save {discountPct}%
                  </span>
                </div>

                {/* CTAs */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => addToCart(product, license)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#7C3AED] bg-[#7C3AED]/20 font-display text-xs tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#7C3AED] cursor-pointer"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] font-display text-xs tracking-[0.12em] text-white uppercase shadow-[0_0_24px_rgba(244,63,94,0.4)] transition-all hover:brightness-110 cursor-pointer"
                  >
                    <Zap className="h-4 w-4" />
                    <span>Buy Now</span>
                  </button>
                </div>

                {/* Highlights */}
                <div className="mt-6 border-t border-[#7C3AED]/35 pt-5">
                  <h2 className="font-display text-xs tracking-[0.16em] text-[#22D3EE] uppercase">
                    Included Features
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {product.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#CBD5E1]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl border border-[#7C3AED]/35 bg-[#0F0F23]/80 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-white uppercase">
                    <FileArchive className="h-4 w-4 text-[#F43F5E]" />
                    <span>Vault Package Files</span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 font-mono text-[11px] text-[#CBD5E1]">
                    {product.includedFiles.map((file) => (
                      <li key={file} className="truncate">
                        &bull; {file}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-[#94A3B8]">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>
                    Verified studio asset &bull; Use code WARRIOR10 at checkout
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ratings & Reviews */}
      <section className="border-b border-[#4C1D95]/45 bg-[#090917] py-16">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="glass-hud rounded-2xl p-7 lg:col-span-4">
              <h2 className="font-display text-xl text-white uppercase">
                Creator Ratings
              </h2>
              <div className="mt-4 flex items-end gap-3">
                <span className="font-display text-5xl text-white">
                  {product.rating.toFixed(1)}
                </span>
                <div className="pb-1">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#94A3B8]">
                    Based on {product.reviewCount} reviews
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                {product.ratingDistribution.map((row) => (
                  <div key={row.stars} className="flex items-center gap-3">
                    <span className="w-12 text-xs font-medium text-[#CBD5E1]">
                      {row.stars} star
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#0F0F23]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: STUDIO_EASE }}
                        className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#F43F5E]"
                      />
                    </div>
                    <span className="w-10 text-right text-xs text-[#94A3B8]">
                      {row.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-8">
              <h2 className="font-display text-xl text-white uppercase">
                Verified Buyer Feedback
              </h2>
              {product.reviews.map((rev) => (
                <div key={rev.author} className="glass-hud rounded-2xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-display text-base text-white uppercase">
                        {rev.author}
                      </div>
                      <div className="text-xs text-[#22D3EE]">{rev.role}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-[#94A3B8]">{rev.date}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-white uppercase sm:text-3xl">
              More In The <span className="text-[#22D3EE]">Vault</span>
            </h2>
            <Link
              href="/products"
              className="text-xs font-semibold tracking-wider text-[#F43F5E] uppercase hover:underline"
            >
              Browse All &rarr;
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
