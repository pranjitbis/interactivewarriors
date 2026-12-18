"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { SERVICES } from "@/data/services";
import { WORK_PROCESS } from "@/data/studio";
import { DynamicIcon } from "@/components/IconMap";
import { AIServiceRecommender } from "@/components/AIServiceRecommender";
import {
  FadeIn,
  Tilt3DCard,
  SectionHeader,
  STUDIO_EASE,
} from "@/components/MotionPrimitives";

const SERVICE_FILTERS = [
  "All",
  "Interactive",
  "Engineering",
  "Creative",
  "Intelligence",
] as const;

export default function ServicesPage() {
  const [filter, setFilter] = useState<(typeof SERVICE_FILTERS)[number]>("All");

  const visibleServices =
    filter === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === filter);

  return (
    <div className="bg-[#0F0F23]">
      {/* Services Hero + Interactive AI Recommender */}
      <section className="bg-metaverse-glow relative border-b border-[#4C1D95]/50 py-16 lg:py-24">
        <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/55 bg-[#7C3AED]/15 px-3.5 py-1 text-[11px] font-bold tracking-[0.22em] text-[#22D3EE] uppercase">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Service Experience // Interactive HUD + AI Engine</span>
            </div>
            <h1 className="mt-4 font-display text-4xl leading-tight text-white uppercase sm:text-5xl lg:text-6xl">
              Our{" "}
              <span className="bg-gradient-to-r from-[#A78BFA] via-[#F43F5E] to-[#22D3EE] bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
              Use our AI Service Recommendation Engine below or enter any of our{" "}
              <strong className="text-white">9 dedicated individual service pages</strong>{" "}
              for deep capabilities, tech stack, virtual walkthroughs, and FAQs.
            </p>
          </FadeIn>

          {/* AI Service Recommender Widget (Directly from Proposal Slide 10) */}
          <div className="mt-10">
            <AIServiceRecommender />
          </div>

          {/* Filter Strip */}
          <div className="mt-12 flex flex-wrap items-center gap-2">
            {SERVICE_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative shrink-0 rounded-xl px-4 py-2 font-display text-xs tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "border border-[#7C3AED]/40 bg-[#1E1C35]/70 text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="services-filter-pill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E]"
                      transition={{ duration: 0.28, ease: STUDIO_EASE }}
                    />
                  )}
                  <span className="relative z-10">
                    {cat === "All" ? `All Services (${SERVICES.length})` : cat}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modular 3D Services Directory */}
      <section className="border-b border-[#4C1D95]/45 py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {visibleServices.map((service) => (
                <Tilt3DCard key={service.slug} intensity={6}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="glass-hud hud-corner-brackets neon-ring-hover group flex h-full flex-col overflow-hidden rounded-2xl"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090917]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1E1C35] via-[#0F0F23]/30 to-transparent" />
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C3AED]/60 bg-[#0F0F23]/85 text-[#22D3EE] backdrop-blur-md transition-colors group-hover:border-[#F43F5E] group-hover:bg-[#F43F5E] group-hover:text-white">
                          <DynamicIcon name={service.icon} className="h-5 w-5" />
                        </span>
                        <span className="rounded-md border border-[#A78BFA]/40 bg-[#0F0F23]/80 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-md">
                          {service.category}
                        </span>
                      </div>
                      <div className="absolute right-3.5 bottom-3 rounded-md border border-[#22D3EE]/40 bg-[#0F0F23]/85 px-2.5 py-1 text-[11px] font-bold text-[#22D3EE] backdrop-blur-md">
                        {service.subServices.length} Modules
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-display text-xl tracking-wide text-white uppercase transition-colors group-hover:text-[#22D3EE]">
                        {service.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        {service.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#7C3AED]/30 pt-4">
                        {service.subServices.slice(0, 3).map((sub) => (
                          <li
                            key={sub.title}
                            className="flex items-center gap-2 text-xs text-[#CBD5E1]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
                            <span className="truncate">{sub.title}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-6">
                        <div className="inline-flex w-full items-center justify-between rounded-xl border border-[#7C3AED]/50 bg-[#0F0F23]/80 px-4 py-2.5 font-display text-xs tracking-[0.12em] text-white uppercase transition-all group-hover:border-[#F43F5E] group-hover:bg-gradient-to-r group-hover:from-[#7C3AED] group-hover:to-[#F43F5E]">
                          <span>Open Dedicated Page</span>
                          <ArrowUpRight className="h-4 w-4" />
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

      {/* 5-Stage Process */}
      <section className="bg-[#090917] py-20">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            eyebrow="Execution Pipeline"
            title="How Every Project"
            highlight="Ships"
            description="Five structured studio sprints from virtual architecture planning to live production."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WORK_PROCESS.map((step) => (
              <div
                key={step.step}
                className="glass-hud hud-corner-brackets rounded-2xl p-5"
              >
                <span className="font-display text-3xl text-[#22D3EE]">
                  {step.step}
                </span>
                <h3 className="mt-3 font-display text-base text-white uppercase">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
