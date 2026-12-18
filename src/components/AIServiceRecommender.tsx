"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Sparkles,
  ArrowUpRight,
  Glasses,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { DynamicIcon } from "./IconMap";
import { STUDIO_EASE } from "./MotionPrimitives";

const GOALS = [
  { id: "game", label: "Build a 2D/3D or Multiplayer Game", slugs: ["game-development", "video-animation"] },
  { id: "vr", label: "Launch VR Walkthrough / AR App", slugs: ["ar-vr-development", "ui-ux-design"] },
  { id: "web", label: "Ship High-Speed Website / SaaS / Store", slugs: ["web-development", "ui-ux-design"] },
  { id: "app", label: "Build iOS & Android Mobile App", slugs: ["mobile-app-development", "ai-ml-development"] },
  { id: "ai", label: "Deploy AI Agents & Automation", slugs: ["ai-ml-development", "it-consulting"] },
  { id: "art", label: "Design System, Brand UI & 3D Art", slugs: ["ui-ux-design", "video-animation"] },
] as const;

const TIMELINES = [
  { id: "sprint", label: "Rapid Prototype (2–4 Weeks)" },
  { id: "mvp", label: "Full Launch MVP (1–3 Months)" },
  { id: "scale", label: "Enterprise / LiveOps Scale (3+ Months)" },
] as const;

export function AIServiceRecommender() {
  const [selectedGoal, setSelectedGoal] = useState<(typeof GOALS)[number]["id"]>("vr");
  const [timeline, setTimeline] = useState<(typeof TIMELINES)[number]["id"]>("mvp");
  const [walkthroughMode, setWalkthroughMode] = useState(false);

  const recommendations = useMemo(() => {
    const goalObj = GOALS.find((g) => g.id === selectedGoal) || GOALS[0];
    return goalObj.slugs
      .map((slug, idx) => {
        const svc = SERVICES.find((s) => s.slug === slug);
        if (!svc) return null;
        return {
          service: svc,
          confidence: idx === 0 ? 98 : 89,
          sprintHint:
            timeline === "sprint"
              ? "2–4 Week Playable / Clickable Vertical Slice"
              : timeline === "mvp"
              ? "6–10 Week Production Build + Store / Cloud Launch"
              : "Dedicated Senior Pod + Ongoing LiveOps & Telemetry",
        };
      })
      .filter(Boolean) as {
      service: (typeof SERVICES)[number];
      confidence: number;
      sprintHint: string;
    }[];
  }, [selectedGoal, timeline]);

  return (
    <div className="glass-hud hud-corner-brackets overflow-hidden rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#7C3AED]/35 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#22D3EE] uppercase">
            <BrainCircuit className="h-4 w-4" aria-hidden="true" />
            <span>AI Service Recommendation Engine</span>
          </div>
          <h2 className="mt-2 font-display text-2xl text-white uppercase sm:text-3xl">
            Find Your Ideal Studio Architecture
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setWalkthroughMode((w) => !w)}
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-display text-xs tracking-wider uppercase transition-all cursor-pointer ${
            walkthroughMode
              ? "border-[#22D3EE] bg-[#22D3EE]/20 text-white shadow-[0_0_20px_rgba(34,211,238,0.3)]"
              : "border-[#7C3AED]/50 bg-[#1E1C35] text-[#CBD5E1] hover:border-[#22D3EE]"
          }`}
        >
          <Glasses className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          <span>{walkthroughMode ? "Virtual Walkthrough Active" : "Preview Virtual Walkthrough"}</span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Interactive Inputs */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <div className="text-xs font-bold tracking-[0.18em] text-[#A78BFA] uppercase">
              01 // What Are You Building?
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {GOALS.map((g) => {
                const active = selectedGoal === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGoal(g.id)}
                    className={`rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "border-[#F43F5E] bg-[#F43F5E]/20 text-white shadow-[0_0_20px_rgba(244,63,94,0.25)]"
                        : "border-[#7C3AED]/35 bg-[#0F0F23]/70 text-[#CBD5E1] hover:border-[#A78BFA]"
                    }`}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold tracking-[0.18em] text-[#A78BFA] uppercase">
              02 // Target Delivery Horizon
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {TIMELINES.map((t) => {
                const active = timeline === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTimeline(t.id)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "border-[#22D3EE] bg-[#7C3AED]/35 text-white"
                        : "border-[#7C3AED]/35 bg-[#0F0F23]/70 text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: AI Output Cards */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex items-center justify-between text-xs font-bold tracking-[0.18em] text-[#22D3EE] uppercase">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Recommended Individual Service Portals</span>
            </span>
            <span>AI Match</span>
          </div>

          {recommendations.map((rec, idx) => (
            <motion.div
              key={`${rec.service.slug}-${timeline}`}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.06, ease: STUDIO_EASE }}
              className={`rounded-xl border p-5 ${
                idx === 0
                  ? "border-[#22D3EE]/60 bg-[#1E1C35]/95 shadow-[0_0_28px_rgba(124,58,237,0.28)]"
                  : "border-[#7C3AED]/35 bg-[#0F0F23]/75"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#F43F5E] text-white">
                    <DynamicIcon name={rec.service.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-lg text-white uppercase">
                      {rec.service.title}
                    </div>
                    <div className="text-xs text-[#22D3EE]">{rec.sprintHint}</div>
                  </div>
                </div>
                <span className="rounded-lg border border-[#22D3EE]/45 bg-[#22D3EE]/15 px-2.5 py-1 font-display text-sm text-[#22D3EE]">
                  {rec.confidence}%
                </span>
              </div>

              {walkthroughMode && (
                <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg border border-[#7C3AED]/40 bg-[#090917]/80 p-3 text-[11px] text-[#CBD5E1]">
                  <div className="flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 text-[#A78BFA]" />
                    <span>Stack: {rec.service.techStack.slice(0, 2).join(" + ")}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{rec.service.subServices.length} Dedicated Modules</span>
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                  href={`/services/${rec.service.slug}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#7C3AED] px-4 font-display text-[11px] tracking-wider text-white uppercase hover:bg-[#6D28D9]"
                >
                  <span>Open Service Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/contact?service=${encodeURIComponent(rec.service.title)}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#F43F5E]/60 bg-[#F43F5E]/15 px-4 font-display text-[11px] tracking-wider text-white uppercase hover:bg-[#F43F5E]"
                >
                  <span>Book Walkthrough</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
