"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { ServiceItem, SERVICES } from "@/data/services";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { SERVICE_PRICING_MAP, LAST_UPDATED_LABEL } from "@/lib/seo";
import { DynamicIcon } from "./IconMap";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  Tilt3DCard,
  SectionHeader,
  STUDIO_EASE,
} from "./MotionPrimitives";

export function ServiceDetailClient({ service }: { service: ServiceItem }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const pricing = SERVICE_PRICING_MAP[service.slug];

  const relatedProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.relatedServiceSlug === service.slug
  );
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    4
  );

  return (
    <div className="bg-[#0F0F23]">
      {/* Individual Service Hero */}
      <section className="bg-metaverse-glow relative overflow-hidden border-b border-[#4C1D95]/50 py-16 lg:py-24">
        <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#CBD5E1] uppercase transition-colors hover:text-[#22D3EE]"
          >
            <ArrowLeft className="h-4 w-4 text-[#22D3EE]" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: STUDIO_EASE }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/20 px-4 py-1.5"
              >
                <DynamicIcon
                  name={service.icon}
                  className="h-4 w-4 text-[#22D3EE]"
                />
                <span className="font-display text-xs tracking-[0.2em] text-white uppercase">
                  {service.category} Portal
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: STUDIO_EASE }}
                className="mt-5 font-display text-4xl leading-[1.04] text-white uppercase sm:text-5xl lg:text-6xl"
              >
                {service.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: STUDIO_EASE }}
                className="mt-3 font-display text-lg text-[#22D3EE] uppercase sm:text-xl"
              >
                {service.tagline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: STUDIO_EASE }}
                className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD5E1]"
              >
                {service.heroDescription}
              </motion.p>

              {/* Visible Pricing & Timeline Transparency (GEO Citation Signal) */}
              {pricing && (
                <div className="glass-hud mt-6 grid grid-cols-1 gap-3 rounded-xl p-4 sm:grid-cols-3">
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-[#A78BFA] uppercase">
                      Typical Investment
                    </div>
                    <div className="mt-0.5 font-display text-sm text-white">
                      {pricing.range}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-[#A78BFA] uppercase">
                      Delivery Timeline
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-[#22D3EE]">
                      {pricing.timeline}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-[#A78BFA] uppercase">
                      Spec Updated
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-[#CBD5E1]">
                      {LAST_UPDATED_LABEL}
                    </div>
                  </div>
                </div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.26, ease: STUDIO_EASE }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-7 font-display text-xs tracking-[0.14em] text-white uppercase shadow-[0_0_28px_rgba(244,63,94,0.4)] transition-all hover:brightness-110"
                >
                  <span>Request a {service.shortTitle} Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="glass-hud inline-flex h-12 items-center gap-2 rounded-xl px-6 font-display text-xs tracking-[0.14em] text-white uppercase transition-colors hover:border-[#22D3EE]"
                >
                  <span>View Related Work</span>
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: STUDIO_EASE }}
              className="lg:col-span-5"
            >
              <Tilt3DCard intensity={7}>
                <div className="glass-hud-strong hud-corner-brackets overflow-hidden rounded-2xl">
                  <div className="aspect-[16/11] w-full overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-2 divide-x divide-[#7C3AED]/35 border-t border-[#7C3AED]/35 bg-[#090917]/85 p-5">
                    <div className="pr-4">
                      <div className="font-display text-3xl text-[#F43F5E]">
                        {service.accentStat}
                      </div>
                      <div className="mt-0.5 text-xs text-[#94A3B8]">
                        {service.accentStatLabel}
                      </div>
                    </div>
                    <div className="pl-4">
                      <div className="font-display text-3xl text-[#22D3EE]">
                        {service.subServices.length}+
                      </div>
                      <div className="mt-0.5 text-xs text-[#94A3B8]">
                        Specialized Modules
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sub-Services Breakdown */}
      <section className="border-b border-[#4C1D95]/45 bg-[#090917] py-20">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            eyebrow="Modular Capabilities"
            title="What We Deliver in"
            highlight={service.shortTitle}
            description={`Specialized engineering and design tracks included in our ${service.title} practice.`}
          />

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.subServices.map((sub, idx) => (
              <StaggerItem key={sub.title}>
                <div className="glass-hud hud-corner-brackets neon-ring-hover flex h-full flex-col rounded-2xl p-6">
                  <span className="font-display text-sm tracking-[0.2em] text-[#22D3EE]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg text-white uppercase">
                    {sub.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {sub.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Deliverables, Tech Stack & Execution Roadmap */}
      <section className="border-b border-[#4C1D95]/45 bg-[#0F0F23] py-20">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <FadeIn className="lg:col-span-6">
              <div className="glass-hud h-full rounded-2xl p-7 sm:p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#22D3EE] uppercase">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Verified Outputs</span>
                </div>
                <h2 className="mt-2 font-display text-2xl text-white uppercase sm:text-3xl">
                  Key Deliverables
                </h2>
                <ul className="mt-6 space-y-3.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#CBD5E1]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F43F5E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-6">
              <div className="glass-hud h-full rounded-2xl p-7 sm:p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#A78BFA] uppercase">
                  <Cpu className="h-4 w-4" />
                  <span>Production Tooling</span>
                </div>
                <h2 className="mt-2 font-display text-2xl text-white uppercase sm:text-3xl">
                  Technology Stack
                </h2>
                <p className="mt-2 text-sm text-[#94A3B8]">
                  Modern engines, frameworks, and cloud tooling powering every build.
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-[#7C3AED]/45 bg-[#0F0F23]/80 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#22D3EE]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="mt-16">
            <SectionHeader
              eyebrow="Sprint Cadence"
              title={`${service.shortTitle}`}
              highlight="Execution Roadmap"
            />
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.processHighlights.map((item) => (
                <div
                  key={item.step}
                  className="glass-hud hud-corner-brackets rounded-2xl p-6"
                >
                  <span className="font-display text-3xl text-[#F43F5E]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg text-white uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#94A3B8]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedProjects.length > 0 && (
        <section className="border-b border-[#4C1D95]/45 bg-[#090917] py-20">
          <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
            <SectionHeader
              eyebrow="Proven Outcomes"
              title="Related"
              highlight="Case Studies"
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/portfolio/${project.slug}`}
                  className="glass-hud neon-ring-hover group flex flex-col overflow-hidden rounded-2xl sm:flex-row"
                >
                  <div className="aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-56">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-xs font-bold tracking-wider text-[#22D3EE] uppercase">
                        {project.category} &bull; {project.impactMetric}{" "}
                        {project.impactLabel}
                      </span>
                      <h3 className="mt-1.5 font-display text-lg text-white group-hover:text-[#22D3EE]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs text-[#94A3B8]">
                        {project.summary}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#F43F5E] uppercase">
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="border-b border-[#4C1D95]/45 bg-[#0F0F23] py-20">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Common Questions"
                title={`${service.shortTitle}`}
                highlight="FAQs"
                description="Scope, ownership, timelines, and virtual walkthrough sessions."
              />
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-6 font-display text-xs tracking-[0.14em] text-white uppercase hover:brightness-110"
              >
                <span>Ask Our Team Directly</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="glass-hud overflow-hidden rounded-2xl"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                    >
                      <span className="font-display text-base text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#22D3EE] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: STUDIO_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#7C3AED]/35 px-6 py-4 text-sm leading-relaxed text-[#CBD5E1]">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-[#090917] py-16">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 font-display text-xl text-white uppercase sm:text-2xl">
              <Layers className="h-5 w-5 text-[#22D3EE]" />
              <span>Explore Other Service Portals</span>
            </h2>
            <Link
              href="/services"
              className="text-xs font-semibold tracking-wider text-[#F43F5E] uppercase hover:underline"
            >
              View All {SERVICES.length} &rarr;
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="glass-hud neon-ring-hover group flex items-center justify-between rounded-xl p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#7C3AED]/50 bg-[#0F0F23] text-[#22D3EE] group-hover:bg-[#F43F5E] group-hover:text-white">
                    <DynamicIcon name={s.icon} className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm text-white uppercase">
                    {s.shortTitle}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#94A3B8] group-hover:text-[#22D3EE]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
