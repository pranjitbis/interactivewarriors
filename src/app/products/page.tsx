"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  ShieldCheck,
  Download,
  Rotate3d,
  Tag,
  Glasses,
} from "lucide-react";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  ProductCategory,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { VRProductInspector } from "@/components/VRProductInspector";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";
import { FadeIn, STUDIO_EASE } from "@/components/MotionPrimitives";

type SortMode = "featured" | "price-asc" | "price-desc" | "rating";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [spotlightProduct, setSpotlightProduct] = useState(PRODUCTS[0]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch =
        selectedCategory === "All" || p.category === selectedCategory;
      const searchMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.formats.some((f) => f.toLowerCase().includes(q));
      return catMatch && searchMatch;
    });

    if (sortMode === "price-asc") {
      return [...list].sort((a, b) => a.pricePersonal - b.pricePersonal);
    }
    if (sortMode === "price-desc") {
      return [...list].sort((a, b) => b.pricePersonal - a.pricePersonal);
    }
    if (sortMode === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedCategory, searchQuery, sortMode]);

  return (
    <div className="bg-[#0F0F23]">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our Products", path: "/products" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Interactive Warriors Digital Store — UI/UX Design Kits & Digital Artwork",
            url: `${SITE_URL}/products`,
          },
        ]}
      />
      {/* VR-Style Products Hero */}
      <section className="bg-metaverse-glow relative border-b border-[#4C1D95]/50 py-16 lg:py-24">
        <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <FadeIn className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/55 bg-[#7C3AED]/15 px-3.5 py-1 text-[11px] font-bold tracking-[0.22em] text-[#22D3EE] uppercase">
                <Glasses className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Product Experience // VR Style</span>
              </div>
              <h1 className="mt-4 font-display text-4xl leading-tight text-white uppercase sm:text-5xl lg:text-6xl">
                Our{" "}
                <span className="bg-gradient-to-r from-[#A78BFA] via-[#F43F5E] to-[#22D3EE] bg-clip-text text-transparent">
                  Products
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
                Explore commercial{" "}
                <strong className="text-white">UI/UX Design Systems</strong>,
                tactical Game HUDs, and collector{" "}
                <strong className="text-white">8K Digital Artwork</strong>.
                Rotate &amp; inspect assets in 3D or preview inside virtual space
                right here.
              </p>

              {/* Promo & Trust Card */}
              <div className="glass-hud mt-6 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#F43F5E] uppercase">
                  <Tag className="h-4 w-4" aria-hidden="true" />
                  <span>Metaverse Vault Rewards Active</span>
                </div>
                <p className="mt-1.5 text-sm text-[#CBD5E1]">
                  Use <strong className="text-white">WARRIOR10</strong> (10% off)
                  or <strong className="text-white">STUDIO20</strong> (20% off)
                  in your slide-over cart.
                </p>
                <div className="mt-3 flex flex-wrap gap-4 border-t border-[#7C3AED]/30 pt-3 text-xs text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1.5">
                    <Rotate3d className="h-3.5 w-3.5 text-[#22D3EE]" />
                    3D Rotate &amp; Inspect
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Download className="h-3.5 w-3.5 text-[#A78BFA]" />
                    Instant Digital Unlock
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    Commercial License Ready
                  </span>
                </div>
              </div>
            </FadeIn>

            {/* Right: Live Interactive 3D VR Product Inspector Stage */}
            <FadeIn delay={0.12} className="lg:col-span-6">
              <VRProductInspector
                product={spotlightProduct}
                activeImage={spotlightProduct.image}
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#94A3B8]">
                  Inspecting:{" "}
                  <strong className="text-white">
                    {spotlightProduct.title.split("—")[0]}
                  </strong>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PRODUCTS.slice(0, 4).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSpotlightProduct(p)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        spotlightProduct.id === p.id
                          ? "border-[#22D3EE] bg-[#7C3AED]/40 text-white"
                          : "border-[#7C3AED]/35 bg-[#1E1C35]/60 text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      {p.title.split("—")[0].trim()}
                    </button>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Search, Category Filter & Sort HUD Bar */}
          <div className="glass-hud mt-12 flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {PRODUCT_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative shrink-0 rounded-xl px-4 py-2 font-display text-xs tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "border border-[#7C3AED]/40 bg-[#0F0F23]/70 text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="products-category-pill"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E]"
                        transition={{ duration: 0.28, ease: STUDIO_EASE }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#22D3EE]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Figma, 8K art, HUD..."
                  aria-label="Search Products"
                  className="h-10 w-full rounded-xl border border-[#7C3AED]/45 bg-[#0F0F23]/85 pl-10 pr-4 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
                />
              </div>

              <div className="relative inline-flex items-center">
                <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A78BFA]" />
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  aria-label="Sort Products"
                  className="h-10 appearance-none rounded-xl border border-[#7C3AED]/45 bg-[#0F0F23]/85 py-2 pl-9 pr-9 text-xs font-semibold leading-tight text-white focus:border-[#22D3EE] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#A78BFA]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="mb-6 flex items-center justify-between text-xs text-[#94A3B8]">
            <span>
              Showing{" "}
              <strong className="text-white">{filteredProducts.length}</strong>{" "}
              digital {filteredProducts.length === 1 ? "asset" : "assets"}
            </span>
            {(selectedCategory !== "All" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="font-semibold text-[#22D3EE] hover:underline cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            {filteredProducts.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-hud rounded-2xl py-20 text-center"
              >
                <h2 className="font-display text-2xl text-white uppercase">
                  No Matching Assets Found
                </h2>
                <p className="mt-2 text-sm text-[#94A3B8]">
                  Try clearing your search or switching vault categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-5 inline-flex h-10 items-center rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-6 font-display text-xs tracking-[0.14em] text-white uppercase cursor-pointer"
                >
                  Show All Products
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`${selectedCategory}-${sortMode}-${searchQuery}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: STUDIO_EASE }}
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
