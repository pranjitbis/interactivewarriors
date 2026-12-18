"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Target,
  Zap,
} from "lucide-react";
import { PortfolioProject, PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { FadeIn, Tilt3DCard, STUDIO_EASE } from "./MotionPrimitives";

export function PortfolioDetailClient({
  project,
}: {
  project: PortfolioProject;
}) {
  const nextProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.slug !== project.slug
  ).slice(0, 2);

  return (
    <div className="bg-[#0F0F23]">
      {/* Case Study Hero */}
      <section className="bg-metaverse-glow relative border-b border-[#4C1D95]/50 py-16 lg:py-24">
        <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#CBD5E1] uppercase transition-colors hover:text-[#22D3EE]"
          >
            <ArrowLeft className="h-4 w-4 text-[#22D3EE]" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-[#F43F5E] px-3 py-1 font-display text-xs tracking-widest text-white uppercase">
                  {project.category} Project
                </span>
                <span className="rounded-md border border-[#7C3AED]/50 bg-[#1E1C35]/80 px-3 py-1 text-xs font-semibold text-[#CBD5E1]">
                  {project.client} &bull; {project.year}
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: STUDIO_EASE }}
                className="mt-5 font-display text-3xl leading-tight text-white uppercase sm:text-5xl"
              >
                {project.title}
              </motion.h1>
              <p className="mt-3 font-display text-lg text-[#22D3EE] uppercase sm:text-xl">
                {project.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
                {project.summary}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {project.results.map((r) => (
                  <div key={r.label} className="glass-hud rounded-xl p-4">
                    <div className="font-display text-2xl text-[#22D3EE] sm:text-3xl">
                      {r.metric}
                    </div>
                    <div className="mt-1 text-xs text-[#94A3B8]">{r.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: STUDIO_EASE }}
              className="lg:col-span-5"
            >
              <Tilt3DCard intensity={7}>
                <div className="glass-hud-strong hud-corner-brackets overflow-hidden rounded-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-[16/11] w-full object-cover"
                  />
                  <div className="border-t border-[#7C3AED]/35 bg-[#090917]/85 p-5">
                    <div className="text-xs font-bold tracking-wider text-[#A78BFA] uppercase">
                      Target Platforms
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.platforms.map((plat) => (
                        <span
                          key={plat}
                          className="rounded-lg border border-[#7C3AED]/45 bg-[#1E1C35] px-3 py-1 text-xs font-semibold text-white"
                        >
                          {plat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Deep Dive */}
      <section className="border-b border-[#4C1D95]/45 bg-[#090917] py-20">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <FadeIn>
              <div className="glass-hud h-full rounded-2xl p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#F43F5E] uppercase">
                  <Target className="h-4 w-4" />
                  <span>The Challenge</span>
                </div>
                <h2 className="mt-3 font-display text-2xl text-white uppercase sm:text-3xl">
                  Problem Space
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                  {project.challenge}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="glass-hud h-full rounded-2xl p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#22D3EE] uppercase">
                  <Zap className="h-4 w-4" />
                  <span>Engineering Solution</span>
                </div>
                <h2 className="mt-3 font-display text-2xl text-white uppercase sm:text-3xl">
                  How We Built It
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                  {project.solution}
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="glass-hud rounded-2xl p-8 lg:col-span-7">
              <h3 className="font-display text-2xl text-white uppercase">
                Shipped Deliverables
              </h3>
              <ul className="mt-5 space-y-3">
                {project.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-3 text-sm text-[#CBD5E1]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22D3EE]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-hud rounded-2xl p-8 lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#A78BFA] uppercase">
                <Cpu className="h-4 w-4" />
                <span>Architecture Stack</span>
              </div>
              <h3 className="mt-2 font-display text-2xl text-white uppercase">
                Technologies Used
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-[#7C3AED]/45 bg-[#0F0F23]/80 px-3.5 py-2 text-xs font-semibold text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 border-t border-[#7C3AED]/35 pt-6">
                <Link
                  href={`/services/${project.relatedServiceSlug}`}
                  className="inline-flex w-full items-center justify-between rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-5 py-3 font-display text-xs tracking-[0.14em] text-white uppercase hover:brightness-110"
                >
                  <span>Explore Related Service Portal</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {project.gallery.map((img, i) => (
              <div
                key={`${img}-${i}`}
                className="glass-hud overflow-hidden rounded-xl"
              >
                <img
                  src={img}
                  alt={`${project.title} gallery ${i + 1}`}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Projects */}
      <section className="py-16">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <h2 className="font-display text-2xl text-white uppercase">
            More From Our <span className="text-[#22D3EE]">Portfolio</span>
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {nextProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/portfolio/${p.slug}`}
                className="glass-hud neon-ring-hover group flex items-center gap-5 rounded-2xl p-4"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-24 w-32 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold tracking-wider text-[#F43F5E] uppercase">
                    {p.category}
                  </span>
                  <h3 className="mt-1 truncate font-display text-lg text-white group-hover:text-[#22D3EE]">
                    {p.title}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs text-[#CBD5E1]">
                    <span>Open Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#22D3EE]" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
