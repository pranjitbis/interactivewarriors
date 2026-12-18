"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Cpu,
  Gamepad2,
  Glasses,
  MapPin,
  Palette,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  STUDIO_INFO,
  STUDIO_METRICS,
  CLIENT_TESTIMONIALS,
} from "@/data/studio";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  Tilt3DCard,
  AnimatedMetricRing,
  SectionHeader,
  STUDIO_EASE,
} from "@/components/MotionPrimitives";

const CRAFT_DISCIPLINES = [
  {
    title: "Game Designers & Engine Programmers",
    description:
      "Unity and Unreal Engine specialists architecting gameplay loops, multiplayer backends, and 60fps cross-platform titles.",
    icon: Gamepad2,
  },
  {
    title: "Spatial & XR Technologists",
    description:
      "Dedicated AR/VR engineers building photorealistic architectural walkthroughs, industrial simulations, and WebAR rooms.",
    icon: Glasses,
  },
  {
    title: "UI/UX Architects & 2D/3D Artists",
    description:
      "Design-system thinkers, concept illustrators, and 3D sculptors crafting futuristic HUDs and collector-grade visual art.",
    icon: Palette,
  },
  {
    title: "Full-Stack Web, Mobile & AI Engineers",
    description:
      "Next.js, Flutter, React Native, and AI/ML engineers transforming ambitious briefs into fast, resilient platforms.",
    icon: Cpu,
  },
];

const STUDIO_VALUES = [
  {
    number: "01",
    title: "Futuristic Craft First",
    text: "Every interface, shader, API route, and micro-interaction is built with unmistakable digital universe energy.",
  },
  {
    number: "02",
    title: "Radical Transparency",
    text: "Weekly playable builds, open milestone tracking, and direct collaboration with senior studio leads.",
  },
  {
    number: "03",
    title: "Performance as Aesthetic",
    text: "90Hz VR comfort, 60fps mobile gameplay, and sub-second Next.js loads — zero lag, zero excuses.",
  },
  {
    number: "04",
    title: "Long-Term Partnership",
    text: "We treat launch day as phase one — scaling LiveOps, telemetry, and product ecosystems alongside you.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#0F0F23]">
      {/* About Hero */}
      <section className="bg-metaverse-glow relative border-b border-[#4C1D95]/50 py-16 lg:py-24">
        <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: STUDIO_EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/55 bg-[#7C3AED]/15 px-3.5 py-1 text-[11px] font-bold tracking-[0.22em] text-[#22D3EE] uppercase"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>About Interactive Warriors Studio</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: STUDIO_EASE }}
                className="mt-5 font-display text-4xl leading-[1.04] text-white uppercase sm:text-5xl lg:text-6xl"
              >
                Experience the World{" "}
                <span className="bg-gradient-to-r from-[#A78BFA] via-[#F43F5E] to-[#22D3EE] bg-clip-text text-transparent">
                  Like Never Before.
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: STUDIO_EASE }}
                className="mt-6 space-y-4 text-base leading-relaxed text-[#CBD5E1]"
              >
                <p>
                  <strong className="text-white">{STUDIO_INFO.legalName}</strong>{" "}
                  is a Gandhinagar creative technology studio uniting game
                  designers, full-stack engineers, 2D/3D artists, UI/UX
                  architects, and VR/AR technologists inside one futuristic
                  digital studio.
                </p>
                <p>
                  We replace flat, forgettable digital experiences with
                  high-immersion virtual universes—shipping photorealistic VR
                  walkthroughs, high-FPS games, conversion-engineered web &amp;
                  mobile platforms, and collector-grade UI/UX &amp; digital art
                  assets.
                </p>
              </motion.div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-7 font-display text-xs tracking-[0.14em] text-white uppercase hover:brightness-110"
                >
                  <span>Work With Our Studio</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="glass-hud inline-flex h-12 items-center gap-2 rounded-xl px-6 font-display text-xs tracking-[0.14em] text-white uppercase hover:border-[#22D3EE]"
                >
                  <span>Explore Shipped Work</span>
                </Link>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.14, ease: STUDIO_EASE }}
              className="lg:col-span-5"
            >
              <Tilt3DCard intensity={7}>
                <div className="glass-hud-strong hud-corner-brackets overflow-hidden rounded-2xl">
                  <img
                    src="/images/about-vr.jpg"
                    alt="Interactive Warriors creative technologist with VR headset"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="flex items-center justify-between border-t border-[#7C3AED]/35 bg-[#090917]/85 px-6 py-4">
                    <div className="flex items-center gap-2.5 text-xs text-[#CBD5E1]">
                      <MapPin className="h-4 w-4 text-[#F43F5E]" />
                      <span>Kudasan, Gandhinagar, Gujarat</span>
                    </div>
                    <span className="rounded-md border border-[#22D3EE]/40 bg-[#22D3EE]/15 px-2.5 py-1 font-display text-[11px] tracking-wider text-[#22D3EE] uppercase">
                      Studio HQ
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-[#4C1D95]/45 bg-[#090917] py-20">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FadeIn>
              <div className="glass-hud hud-corner-brackets h-full rounded-2xl p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#22D3EE] uppercase">
                  <Compass className="h-4 w-4" />
                  <span>Our Mission</span>
                </div>
                <h2 className="mt-3 font-display text-2xl text-white uppercase sm:text-3xl">
                  Fuse Art &amp; Code Into Spatial Reality
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  Empower startups, game studios, and global brands with
                  next-gen interactive software, VR/AR walkthroughs, and design
                  systems that elevate brand recall and engagement.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="glass-hud hud-corner-brackets h-full rounded-2xl p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#F43F5E] uppercase">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Our Vision</span>
                </div>
                <h2 className="mt-3 font-display text-2xl text-white uppercase sm:text-3xl">
                  Next-Gen Metaverse &amp; Creative Tech Leader
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  Build India&apos;s premier independent digital universe
                  studio—trusted equally for enterprise engineering and our
                  original 3D UI/UX &amp; digital artwork vault.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Capability Rings */}
      <section className="border-b border-[#4C1D95]/45 bg-[#0F0F23] py-20">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            eyebrow="Studio Benchmarks"
            title="Core Capability"
            highlight="Index"
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_METRICS.map((m) => (
              <AnimatedMetricRing
                key={m.label}
                value={m.value}
                label={m.label}
                detail={m.detail}
                suffix={m.suffix}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Craft Pods & Values */}
      <section className="border-b border-[#4C1D95]/45 bg-[#090917] py-20">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeader
            eyebrow="Multidisciplinary Squads"
            title="The Team Behind"
            highlight="Every Build"
          />
          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CRAFT_DISCIPLINES.map((pod) => {
              const Icon = pod.icon;
              return (
                <StaggerItem key={pod.title}>
                  <div className="glass-hud neon-ring-hover flex h-full gap-5 rounded-2xl p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#7C3AED]/55 bg-[#0F0F23] text-[#22D3EE]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-white uppercase">
                        {pod.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        {pod.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <div className="mt-20">
            <SectionHeader
              eyebrow="Operating Principles"
              title="What Guides"
              highlight="Our Studio"
            />
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STUDIO_VALUES.map((val) => (
                <div
                  key={val.number}
                  className="glass-hud hud-corner-brackets rounded-2xl p-6"
                >
                  <span className="font-display text-3xl text-[#F43F5E]">
                    {val.number}
                  </span>
                  <h3 className="mt-3 font-display text-lg text-white uppercase">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                    {val.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Partnerships"
              title="Trusted by"
              highlight="Founders & CTOs"
            />
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A78BFA] uppercase">
              <Users className="h-4 w-4 text-[#22D3EE]" />
              <span>Direct Senior Leadership</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLIENT_TESTIMONIALS.map((t) => (
              <div key={t.name} className="glass-hud rounded-2xl p-6">
                <p className="text-sm leading-relaxed text-[#CBD5E1]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 border-t border-[#7C3AED]/30 pt-4">
                  <div className="font-display text-base text-white uppercase">
                    {t.name}
                  </div>
                  <div className="text-xs text-[#22D3EE]">
                    {t.role} &bull; {t.project}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
