"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Star,
  Quote,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Glasses,
  Gamepad2,
  Layers,
  ShoppingBag,
  Monitor,
  Smartphone,
  Play,
  Compass,
} from "lucide-react";
import {
  STUDIO_INFO,
  STUDIO_HIGHLIGHTS,
  STUDIO_METRICS,
  CLIENT_TESTIMONIALS,
} from "@/data/studio";
import { SERVICES } from "@/data/services";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
} from "@/data/portfolio";
import { PRODUCTS } from "@/data/products";
import { DynamicIcon } from "@/components/IconMap";
import { ProductCard } from "@/components/ProductCard";
import { GamingZoneSection } from "@/components/GamingZoneSection";
import { GeoKnowledgeSection } from "@/components/GeoKnowledgeSection";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  Tilt3DCard,
  AnimatedMetricRing,
  SectionHeader,
  STUDIO_EASE,
} from "@/components/MotionPrimitives";

const VIRTUAL_PORTALS = [
  {
    code: "PORTAL // 01",
    title: "Our Products",
    subtitle: "3D VR Inspect Store — UI/UX Kits & 8K Digital Art",
    href: "/products",
    icon: ShoppingBag,
    accent: "from-[#7C3AED] to-[#22D3EE]",
    badge: "8 Assets Live",
  },
  {
    code: "PORTAL // 02",
    title: "Our Services",
    subtitle: "9 Individual Service Pages + AI Service Recommender",
    href: "/services",
    icon: Layers,
    accent: "from-[#F43F5E] to-[#7C3AED]",
    badge: "9 Dedicated Pages",
  },
  {
    code: "PORTAL // 03",
    title: "Our Portfolio",
    subtitle: "Web, Mobile App, Game & VR Spatial Case Studies",
    href: "/portfolio",
    icon: Gamepad2,
    accent: "from-[#22D3EE] to-[#7C3AED]",
    badge: "Web • App • Game • VR",
  },
  {
    code: "PORTAL // 04",
    title: "Gaming Zone",
    subtitle: "Live Streams, Season Leaderboards & XP Rewards",
    href: "#gaming-zone",
    icon: Glasses,
    accent: "from-[#A78BFA] to-[#F43F5E]",
    badge: "Community Hub",
  },
];

const USER_FLOW_STEPS = [
  { num: "01", title: "Enter Virtual Lobby", detail: "Step into our futuristic VR/AR studio control deck." },
  { num: "02", title: "Choose Your Portal", detail: "Jump straight into Games, Products, Services, or Portfolio." },
  { num: "03", title: "Explore in Immersive View", detail: "Rotate 3D assets, run AI recommendations & inspect case studies." },
  { num: "04", title: "Engage & Convert", detail: "Unlock commercial digital licenses or launch a studio sprint." },
];

const RESPONSIVE_MODES = [
  {
    id: "desktop",
    label: "Desktop → Full Immersion",
    icon: Monitor,
    specs: ["60–120 FPS Framer Motion 3D Tilt", "Glassmorphic Multi-Layer HUD", "Full Interactive VR Inspector & Mega-Menus"],
    detail: "Expansive widescreen spatial canvas crafted for high-impact agency demos, 3D inspection, and deep case-study storytelling.",
  },
  {
    id: "mobile",
    label: "Mobile → Simplified 3D",
    icon: Smartphone,
    specs: ["Battery-Safe GPU Transforms", "44px+ Thumb-Zone Touch Targets", "Zero Horizontal Overflow & Snappy Carousels"],
    detail: "Fluid mobile-first architecture keeping all 3D store previews, filters, and checkout flows effortless on any smartphone.",
  },
  {
    id: "vr",
    label: "VR → Future-Ready Version",
    icon: Glasses,
    specs: ["OpenXR / WebXR Spatial Ready", "High-Contrast 4.5:1+ HUD Readability", "90Hz Comfort-Tuned Motion Tokens"],
    detail: "Designed with spatial UI distance hierarchy and gaze-friendly cards so Interactive Warriors transitions seamlessly into headset browsers.",
  },
] as const;

export default function HomePage() {
  const [activePortfolioTab, setActivePortfolioTab] = useState<
    "All" | PortfolioCategory
  >("All");
  const [responsiveTab, setResponsiveTab] = useState<"desktop" | "mobile" | "vr">("desktop");
  const [conceptPlaying, setConceptPlaying] = useState(false);

  const filteredPortfolio =
    activePortfolioTab === "All"
      ? PORTFOLIO_PROJECTS.slice(0, 4)
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activePortfolioTab);

  const activeResponsive =
    RESPONSIVE_MODES.find((r) => r.id === responsiveTab) || RESPONSIVE_MODES[0];

  return (
    <div className="overflow-x-clip bg-[#0F0F23]">
      {/* ================= VIRTUAL LOBBY HERO ================= */}
      <section className="relative min-h-[90vh] w-full overflow-hidden border-b border-[#4C1D95]/55 bg-[#0F0F23]">
        {/* Layered Spatial Background */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-warrior.jpg"
            alt="Interactive Warriors Metaverse & VR hero artwork"
            className="h-full w-full object-cover object-center opacity-55 mix-blend-lighten"
          />
          <div className="bg-metaverse-glow absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F23] via-[#0F0F23]/90 to-[#0F0F23]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F23] via-transparent to-[#090917]/60" />
          <div className="bg-metaverse-grid absolute inset-0 opacity-65" />
        </div>

        <div className="relative mx-auto flex min-h-[90vh] w-full max-w-[1600px] flex-col justify-center px-4 py-16 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left: Main Futuristic Value Prop */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: STUDIO_EASE }}
                className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#7C3AED]/60 bg-[#1E1C35]/80 px-4 py-1.5 backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                <span className="font-display text-[11px] tracking-[0.2em] text-white uppercase">
                  Futuristic &bull; Metaverse &bull; VR/AR Experience
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: STUDIO_EASE }}
                className="mt-6 font-display text-4xl leading-[1.02] tracking-wide text-white uppercase sm:text-6xl lg:text-7xl"
              >
                Enter Our{" "}
                <span className="bg-gradient-to-r from-[#A78BFA] via-[#F43F5E] to-[#22D3EE] bg-clip-text text-transparent">
                  Digital Universe.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: STUDIO_EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg"
              >
                <strong className="text-white">Interactive Warriors Studio</strong>{" "}
                — <em>We Make It Real.</em> A next-gen creative technology studio
                uniting <strong className="text-white">Gaming</strong>,{" "}
                <strong className="text-white">3D Products</strong>,{" "}
                <strong className="text-white">Full-Stack Services</strong>, and{" "}
                <strong className="text-white">VR/AR Experiences</strong> inside
                one immersive interface.
              </motion.p>

              {/* Primary CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: STUDIO_EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <Link
                  href="/products"
                  className="inline-flex h-13 items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-7 font-display text-sm tracking-[0.12em] text-white uppercase shadow-[0_0_32px_rgba(244,63,94,0.42)] transition-all hover:brightness-110"
                >
                  <span>Explore 3D Products</span>
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="glass-hud inline-flex h-13 items-center gap-2.5 rounded-xl px-7 font-display text-sm tracking-[0.12em] text-white uppercase transition-all hover:border-[#22D3EE] hover:text-[#22D3EE]"
                >
                  <span>AI Service Portal</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>

              {/* Social Channels */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.34 }}
                className="mt-9 flex flex-wrap items-center gap-2.5"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-[#94A3B8] uppercase">
                  Channels:
                </span>
                {STUDIO_INFO.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#7C3AED]/40 bg-[#1E1C35]/70 px-3 py-1.5 text-xs font-semibold text-[#CBD5E1] backdrop-blur-sm transition-all hover:border-[#22D3EE] hover:text-white"
                  >
                    <span>{social.name}</span>
                    <ExternalLink className="h-3 w-3 text-[#22D3EE]" aria-hidden="true" />
                  </a>
                ))}
              </motion.div>
            </div>

            {/* Right: Interactive Virtual Lobby Portal Launcher (4 Modular 3D Portals) */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: STUDIO_EASE }}
              className="lg:col-span-5"
            >
              <div className="glass-hud-strong hud-corner-brackets rounded-2xl p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#7C3AED]/35 pb-3.5">
                  <div className="flex items-center gap-2">
                    <Compass className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    <span className="font-display text-xs tracking-[0.2em] text-white uppercase">
                      Virtual Lobby // Select Portal
                    </span>
                  </div>
                  <span className="rounded bg-[#22D3EE]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#22D3EE]">
                    4 ZONES ACTIVE
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {VIRTUAL_PORTALS.map((portal) => {
                    const Icon = portal.icon;
                    return (
                      <Link
                        key={portal.title}
                        href={portal.href}
                        className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#7C3AED]/40 bg-[#0F0F23]/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:shadow-[0_0_24px_rgba(124,58,237,0.35)]"
                      >
                        <div className="flex items-center justify-between">
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${portal.accent} text-white`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]" />
                        </div>
                        <div className="mt-3.5">
                          <div className="font-mono text-[10px] font-semibold text-[#A78BFA]">
                            {portal.code}
                          </div>
                          <div className="mt-0.5 font-display text-base text-white uppercase group-hover:text-[#22D3EE]">
                            {portal.title}
                          </div>
                          <p className="mt-1 text-[11px] leading-snug text-[#94A3B8]">
                            {portal.subtitle}
                          </p>
                        </div>
                        <div className="mt-3 inline-block w-fit rounded bg-[#1E1C35] px-2 py-0.5 text-[10px] font-semibold text-[#CBD5E1]">
                          {portal.badge}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Studio Highlights Telemetry Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38, ease: STUDIO_EASE }}
            className="mt-14 grid grid-cols-2 gap-4 border-t border-[#4C1D95]/45 pt-8 sm:grid-cols-4"
          >
            {STUDIO_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="glass-hud rounded-xl px-5 py-4">
                <div className="font-display text-2xl text-white sm:text-3xl">
                  {item.value}
                </div>
                <div className="mt-1 text-[11px] font-semibold tracking-wider text-[#A78BFA] uppercase">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= PROPOSED 4-STEP IMMERSIVE USER FLOW ================= */}
      <section className="border-b border-[#4C1D95]/45 bg-[#090917] py-14">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {USER_FLOW_STEPS.map((step) => (
              <div
                key={step.num}
                className="glass-hud flex items-start gap-4 rounded-xl p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#F43F5E] font-display text-sm text-white">
                  {step.num}
                </span>
                <div>
                  <h2 className="font-display text-sm tracking-wide text-white uppercase">
                    {step.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICES PORTAL (9 INDIVIDUAL PAGES) ================= */}
      <section className="relative border-b border-[#4C1D95]/45 bg-[#0F0F23] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Service Experience"
              title="Interactive"
              highlight="Services"
              description="Modular 3D service cards, an AI Service Recommendation Engine, and 9 individual dedicated service pages."
            />
            <FadeIn delay={0.12}>
              <Link
                href="/services"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-5 font-display text-xs tracking-[0.14em] text-white uppercase transition-all hover:brightness-110"
              >
                <span>Open Services + AI Recommender</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </FadeIn>
          </div>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <StaggerItem key={service.slug}>
                <Tilt3DCard intensity={6}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="glass-hud hud-corner-brackets neon-ring-hover group flex h-full flex-col rounded-2xl p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#7C3AED]/55 bg-[#0F0F23] text-[#22D3EE] transition-all duration-300 group-hover:border-[#F43F5E] group-hover:bg-[#F43F5E] group-hover:text-white">
                        <DynamicIcon name={service.icon} className="h-6 w-6" />
                      </div>
                      <span className="rounded-md border border-[#7C3AED]/45 bg-[#7C3AED]/15 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#A78BFA] uppercase">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl tracking-wide text-white uppercase transition-colors group-hover:text-[#22D3EE]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                      {service.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {service.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#7C3AED]/30 bg-[#0F0F23]/80 px-2 py-0.5 text-[11px] text-[#CBD5E1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#7C3AED]/30 pt-4 text-xs font-bold tracking-wider text-white uppercase">
                      <span>Enter Service Page</span>
                      <ArrowUpRight className="h-4 w-4 text-[#F43F5E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                </Tilt3DCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ================= PORTFOLIO PORTAL (WEB, APP, GAME & VR) ================= */}
      <section className="relative border-b border-[#4C1D95]/45 bg-[#0B0B1D] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Immersive Case Studies"
              title="Our"
              highlight="Portfolio"
              description="Production deployments across Web Platforms, Mobile Apps, Unity/Unreal Games, and Photorealistic VR Walkthroughs."
            />

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {PORTFOLIO_CATEGORIES.map((tab) => {
                const active = activePortfolioTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActivePortfolioTab(tab)}
                    className={`relative shrink-0 rounded-xl px-4 py-2 font-display text-xs tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "border border-[#7C3AED]/40 bg-[#1E1C35]/70 text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="home-portfolio-pill"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E]"
                        transition={{ duration: 0.28, ease: STUDIO_EASE }}
                      />
                    )}
                    <span className="relative z-10">
                      {tab === "All" ? "All Work" : tab}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePortfolioTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: STUDIO_EASE }}
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {filteredPortfolio.map((project) => (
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
                        <span className="rounded-md bg-[#F43F5E] px-2.5 py-1 font-display text-[11px] tracking-widest text-white uppercase">
                          {project.category}
                        </span>
                        <span className="rounded-md border border-[#A78BFA]/40 bg-[#0F0F23]/80 px-2.5 py-1 text-xs font-semibold text-[#CBD5E1] backdrop-blur-md">
                          {project.year}
                        </span>
                      </div>

                      <div className="glass-hud-strong absolute right-4 bottom-4 rounded-xl px-3.5 py-2 text-right">
                        <div className="font-display text-xl leading-none text-[#22D3EE]">
                          {project.impactMetric}
                        </div>
                        <div className="mt-0.5 text-[10px] font-semibold text-[#CBD5E1]">
                          {project.impactLabel}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="text-xs font-semibold tracking-wider text-[#A78BFA] uppercase">
                        {project.client}
                      </div>
                      <h3 className="mt-1.5 font-display text-xl text-white transition-colors group-hover:text-[#22D3EE] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-[#94A3B8]">
                        {project.summary}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-[#7C3AED]/30 pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.platforms.slice(0, 3).map((plat) => (
                            <span
                              key={plat}
                              className="rounded-md border border-[#7C3AED]/35 bg-[#0F0F23]/80 px-2 py-0.5 text-[11px] text-[#CBD5E1]"
                            >
                              {plat}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-[#F43F5E] uppercase">
                          <span>Inspect</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Tilt3DCard>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="glass-hud inline-flex h-12 items-center gap-2 rounded-xl px-7 font-display text-xs tracking-[0.14em] text-white uppercase transition-all hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <span>Open Full Portfolio ({PORTFOLIO_PROJECTS.length} Projects)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= PRODUCTS PORTAL (3D VR STYLE STORE) ================= */}
      <section className="relative border-b border-[#4C1D95]/45 bg-[#0F0F23] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="VR-Style Product Experience"
              title="Our Digital"
              highlight="Products"
              description="Rotate & inspect UI/UX Design Kits, Game HUDs, and 8K Digital Art in interactive 3D virtual view before you buy."
            />
            <FadeIn delay={0.12}>
              <Link
                href="/products"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-5 font-display text-xs tracking-[0.14em] text-white uppercase transition-all hover:brightness-110"
              >
                <span>Enter 3D Products Store</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </FadeIn>
          </div>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {PRODUCTS.slice(0, 4).map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ================= GAMING ZONE (LIVE STREAMS, LEADERBOARDS, REWARDS) ================= */}
      <GamingZoneSection />

      {/* ================= RESPONSIVE STRATEGY + CONCEPT VIDEO SHOWCASE ================= */}
      <section className="bg-metaverse-glow relative border-b border-[#4C1D95]/45 bg-[#0F0F23] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Responsive Strategy Module */}
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Multi-Device Immersion"
                title="Responsive"
                highlight="Strategy"
                description="Engineered from desktop 3D immersion down to battery-safe mobile 3D and future-ready VR headsets."
              />

              <div className="mt-7 flex flex-wrap gap-2">
                {RESPONSIVE_MODES.map((m) => {
                  const Icon = m.icon;
                  const active = responsiveTab === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setResponsiveTab(m.id)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-display text-xs tracking-wider uppercase transition-all cursor-pointer ${
                        active
                          ? "border-[#22D3EE] bg-[#7C3AED]/35 text-white shadow-[0_0_20px_rgba(34,211,238,0.25)]"
                          : "border-[#7C3AED]/35 bg-[#1E1C35]/60 text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      <Icon className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="glass-hud hud-corner-brackets mt-5 rounded-2xl p-6">
                <h3 className="font-display text-xl text-white uppercase">
                  {activeResponsive.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  {activeResponsive.detail}
                </p>
                <ul className="mt-4 space-y-2">
                  {activeResponsive.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-2.5 text-xs font-semibold text-[#A78BFA]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Concept Showcase Module */}
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Futuristic UI Concept Demo"
                title="Concept"
                highlight="Showcase"
                description="Visualizing Interactive Warriors as a live VR/AR spatial universe combining gaming HUDs, glassmorphism, and 3D product rooms."
              />

              <div className="glass-hud-strong hud-corner-brackets mt-7 overflow-hidden rounded-2xl">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090917]">
                  <img
                    src={conceptPlaying ? "/images/portfolio-vr.jpg" : "/images/about-vr.jpg"}
                    alt="Interactive Warriors VR/AR Concept Showcase"
                    className="h-full w-full object-cover transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F23] via-[#0F0F23]/25 to-transparent" />

                  <div className="absolute top-4 left-4 rounded-md border border-[#22D3EE]/50 bg-[#0F0F23]/80 px-3 py-1 font-mono text-[11px] font-bold text-[#22D3EE] backdrop-blur-md">
                    {conceptPlaying ? "SIMULATING VR WALKTHROUGH // 90HZ" : "CONCEPT UI DEMO // INTERACTIVE"}
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setConceptPlaying((p) => !p)}
                      className="inline-flex items-center gap-2.5 rounded-full border border-[#22D3EE]/70 bg-[#0F0F23]/85 px-6 py-3 font-display text-xs tracking-[0.14em] text-white uppercase shadow-[0_0_32px_rgba(34,211,238,0.45)] backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Play className="h-4 w-4 text-[#F43F5E]" aria-hidden="true" />
                      <span>
                        {conceptPlaying ? "Switch Back to Control Deck" : "Preview Virtual Space"}
                      </span>
                    </button>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 text-xs">
                    <span className="font-semibold text-[#CBD5E1]">
                      Interactive Warriors Studio Pvt. Ltd.
                    </span>
                    <a
                      href={STUDIO_INFO.socials.find((s) => s.name === "YouTube")?.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#F43F5E] hover:underline"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STUDIO BENCHMARKS + TESTIMONIALS ================= */}
      <section className="border-b border-[#4C1D95]/45 bg-[#090917] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            eyebrow="Studio Precision"
            title="The World Like"
            highlight="Never Before"
            description="Proven delivery metrics across interactive games, spatial VR, web/app engineering, and visual design."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_METRICS.map((metric) => (
              <AnimatedMetricRing
                key={metric.label}
                value={metric.value}
                label={metric.label}
                detail={metric.detail}
                suffix={metric.suffix}
              />
            ))}
          </div>

          <div className="mt-24">
            <SectionHeader
              eyebrow="Partner Reviews"
              title="Trusted by"
              highlight="Founders & CTOs"
            />

            <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CLIENT_TESTIMONIALS.map((t) => (
                <StaggerItem key={t.name}>
                  <div className="glass-hud hud-corner-brackets flex h-full flex-col rounded-2xl p-7">
                    <div className="flex items-center justify-between">
                      <Quote className="h-7 w-7 text-[#7C3AED]" aria-hidden="true" />
                      <div className="flex gap-0.5">
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-amber-400 text-amber-400"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-5 flex-1 text-sm leading-relaxed text-[#CBD5E1]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="mt-6 border-t border-[#7C3AED]/30 pt-4">
                      <div className="font-display text-base text-white uppercase">
                        {t.name}
                      </div>
                      <div className="text-xs font-semibold text-[#22D3EE]">
                        {t.role} &mdash; {t.project}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ================= GEO KNOWLEDGE, COMPARISON TABLE & FAQS ================= */}
      <GeoKnowledgeSection />

      {/* ================= FINAL CTA ================= */}
      <section className="relative overflow-hidden bg-[#0F0F23] py-20 lg:py-24">
        <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <FadeIn>
            <div className="glass-hud-strong hud-corner-brackets relative overflow-hidden rounded-3xl border-[#7C3AED]/55 bg-gradient-to-br from-[#1E1C35]/95 via-[#13112B]/95 to-[#2A102F]/90 p-8 sm:p-12 lg:p-16">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-[#22D3EE] uppercase">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Studio Sprints Open for 2026</span>
                  </span>
                  <h2 className="mt-3 font-display text-3xl leading-tight text-white uppercase sm:text-4xl lg:text-5xl">
                    Ready to Build Inside the{" "}
                    <span className="bg-gradient-to-r from-[#A78BFA] via-[#F43F5E] to-[#22D3EE] bg-clip-text text-transparent">
                      Next Dimension?
                    </span>
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                    Launch your Web platform, Mobile App, Unity/Unreal Game, VR
                    Walkthrough, or equip your team with our commercial UI/UX
                    kits &amp; digital artworks.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
                  <Link
                    href="/contact"
                    className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-7 font-display text-sm tracking-[0.14em] text-white uppercase shadow-[0_0_30px_rgba(244,63,94,0.42)] transition-all hover:brightness-110"
                  >
                    <span>Start a Studio Mission</span>
                    <ArrowUpRight className="h-5 w-5" />
                  </Link>
                  <Link
                    href="/products"
                    className="glass-hud inline-flex h-13 items-center justify-center gap-2 rounded-xl px-7 font-display text-sm tracking-[0.14em] text-white uppercase transition-colors hover:border-[#22D3EE]"
                  >
                    <span>Visit 3D Product Vault</span>
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
