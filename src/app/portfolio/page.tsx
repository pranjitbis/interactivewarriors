"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
} from "@/data/portfolio";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";
import { FadeIn, Tilt3DCard, STUDIO_EASE } from "@/components/MotionPrimitives";

export default function PortfolioPage() {
  const [selected, setSelected] = useState<"All" | PortfolioCategory>("All");

  const projects =
    selected === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selected);

  const countFor = (cat: "All" | PortfolioCategory) =>
    cat === "All"
      ? PORTFOLIO_PROJECTS.length
      : PORTFOLIO_PROJECTS.filter((p) => p.category === cat).length;

  return (
    <div className="bg-[#0F0F23]">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our Portfolio", path: "/portfolio" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Interactive Warriors Portfolio — Web, App, Game & VR Projects",
            url: `${SITE_URL}/portfolio`,
          },
        ]}
      />
      {/* Portfolio Hero */}
      <section className="bg-metaverse-glow relative border-b border-[#4C1D95]/50 py-16 lg:py-24">
        <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/55 bg-[#7C3AED]/15 px-3.5 py-1 text-[11px] font-bold tracking-[0.22em] text-[#22D3EE] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Web, App, Game &amp; VR Spatial Showcase</span>
            </div>
            <h1 className="mt-4 font-display text-4xl leading-tight text-white uppercase sm:text-5xl lg:text-6xl">
              Our{" "}
              <span className="bg-gradient-to-r from-[#A78BFA] via-[#F43F5E] to-[#22D3EE] bg-clip-text text-transparent">
                Portfolio
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
              Explore shipped digital deployments across four core pillars:{" "}
              <strong className="text-white">Web Platforms</strong>,{" "}
              <strong className="text-white">Mobile Apps</strong>,{" "}
              <strong className="text-white">Unity &amp; Unreal Games</strong>,
              and <strong className="text-white">Spatial VR Solutions</strong>.
            </p>
          </FadeIn>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`relative shrink-0 rounded-xl px-5 py-2.5 font-display text-xs tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "border border-[#7C3AED]/40 bg-[#1E1C35]/70 text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-page-pill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E]"
                      transition={{ duration: 0.28, ease: STUDIO_EASE }}
                    />
                  )}
                  <span className="relative z-10">
                    {cat === "All" ? "All Projects" : `${cat} Projects`} (
                    {countFor(cat)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3D Case Study Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: STUDIO_EASE }}
              className="grid grid-cols-1 gap-8 md:grid-cols-2"
            >
              {projects.map((project) => (
                <Tilt3DCard key={project.slug} intensity={6}>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="glass-hud hud-corner-brackets neon-ring-hover group flex h-full flex-col overflow-hidden rounded-2xl"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090917]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1E1C35] via-[#0F0F23]/25 to-transparent" />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="rounded-md bg-[#F43F5E] px-3 py-1 font-display text-[11px] tracking-widest text-white uppercase">
                          {project.category}
                        </span>
                        <span className="rounded-md border border-[#A78BFA]/40 bg-[#0F0F23]/80 px-2.5 py-1 text-xs text-[#CBD5E1] backdrop-blur-md">
                          {project.year}
                        </span>
                      </div>

                      <div className="glass-hud-strong absolute right-4 bottom-4 rounded-xl px-4 py-2.5 text-right">
                        <div className="font-display text-2xl leading-none text-[#22D3EE]">
                          {project.impactMetric}
                        </div>
                        <div className="mt-1 text-[11px] text-[#CBD5E1]">
                          {project.impactLabel}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="text-xs font-semibold tracking-wider text-[#A78BFA] uppercase">
                        Client: {project.client}
                      </div>
                      <h2 className="mt-2 font-display text-2xl text-white transition-colors group-hover:text-[#22D3EE]">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.techStack.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-[#7C3AED]/35 bg-[#0F0F23]/80 px-2.5 py-1 text-[11px] font-medium text-[#CBD5E1]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-6">
                        <div className="flex items-center justify-between border-t border-[#7C3AED]/30 pt-4 text-xs font-bold tracking-wider text-white uppercase">
                          <span className="text-[#94A3B8]">
                            {project.platforms.join(" / ")}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#F43F5E]">
                            <span>Case Study</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Tilt3DCard>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
