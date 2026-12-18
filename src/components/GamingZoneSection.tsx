"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Radio,
  Trophy,
  Gift,
  Eye,
  Play,
  Sparkles,
  CheckCircle2,
  Gamepad2,
  ArrowUpRight,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { SectionHeader, STUDIO_EASE } from "./MotionPrimitives";

const LIVE_STREAMS = [
  {
    id: "stream-1",
    title: "Unreal Engine 5.5 — Neon Vanguard Boss Arena Lighting Live",
    host: "IW Tech Art Squad",
    viewers: "1,420",
    category: "Game Dev Live",
    fps: "60 FPS // 4K",
    thumbnail: "/images/portfolio-game.jpg",
  },
  {
    id: "stream-2",
    title: "Meta Quest 3 Architectural VR Walkthrough — Shader Optimization",
    host: "Spatial XR Lab",
    viewers: "986",
    category: "VR Control Room",
    fps: "90 HZ // OpenXR",
    thumbnail: "/images/portfolio-vr.jpg",
  },
  {
    id: "stream-3",
    title: "Cyber Sentinel Concept Sculpting & Tactical HUD Breakdown",
    host: "Concept Art Studio",
    viewers: "764",
    category: "Digital Art Live",
    fps: "4K // Blender",
    thumbnail: "/images/product-cyber-art.jpg",
  },
];

const LEADERBOARD = [
  { rank: 1, handle: "KuroVanguard", tier: "Apex Architect", xp: "24,850 XP", arena: "Neon Vanguard", winRate: "94%" },
  { rank: 2, handle: "AetherPulse_XR", tier: "Spatial Pioneer", xp: "21,420 XP", arena: "VR Speedrun", winRate: "91%" },
  { rank: 3, handle: "NyxCyberDesign", tier: "HUD Master", xp: "19,980 XP", arena: "UI/UX Arena", winRate: "89%" },
  { rank: 4, handle: "DracoUnreal", tier: "Core Warrior", xp: "18,340 XP", arena: "Hyper Arcade", winRate: "86%" },
  { rank: 5, handle: "ValkyrieMesh", tier: "3D Sculptor", xp: "17,110 XP", arena: "Art Challenge", winRate: "85%" },
];

const REWARDS = [
  {
    id: "rew-1",
    tier: "Level 01 Unlock",
    title: "10% Off Digital Products Vault",
    code: "WARRIOR10",
    xpRequired: "500 XP — Unlocked",
    desc: "Instant 10% discount on any UI/UX Design Kit, Game HUD, or 8K Digital Artwork.",
  },
  {
    id: "rew-2",
    tier: "Level 02 Unlock",
    title: "20% Off Commercial Studio License",
    code: "STUDIO20",
    xpRequired: "1,500 XP — Unlocked",
    desc: "Save 20% when equipping your studio team with Commercial-licensed assets.",
  },
  {
    id: "rew-3",
    tier: "Level 03 VIP",
    title: "Free 30-Min VR / Game Architecture Audit",
    code: "CONSULT",
    xpRequired: "2,500 XP — Ready",
    desc: "Direct strategy session with Interactive Warriors engineers & art directors.",
  },
];

export function GamingZoneSection() {
  const { applyCoupon, openCart } = useCart();
  const [activeTab, setActiveTab] = useState<"streams" | "leaderboard" | "rewards">("streams");
  const [selectedStream, setSelectedStream] = useState(LIVE_STREAMS[0]);
  const [claimedCode, setClaimedCode] = useState<string | null>(null);

  const handleClaimReward = (code: string) => {
    if (code === "CONSULT") return;
    applyCoupon(code);
    setClaimedCode(code);
  };

  return (
    <section
      id="gaming-zone"
      className="relative border-b border-[#4C1D95]/45 bg-[#0B0B1D] py-20 lg:py-28"
    >
      <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-35" />
      <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Gaming Zone & Community Hub"
            title="Live Streams, Ranks &"
            highlight="Warrior Rewards"
            description="A gamified metaverse community deck uniting live dev streams, competitive leaderboards, and unlockable studio perks."
          />

          {/* 3-Pillar Gaming Zone Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "streams" as const, label: "01 // Live Streams", icon: Radio },
              { id: "leaderboard" as const, label: "02 // Leaderboards", icon: Trophy },
              { id: "rewards" as const, label: "03 // Rewards System", icon: Gift },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-xs tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "border border-[#7C3AED]/40 bg-[#1E1C35]/60 text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gaming-zone-pill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] shadow-[0_0_22px_rgba(124,58,237,0.45)]"
                      transition={{ duration: 0.28, ease: STUDIO_EASE }}
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "streams" && (
            <motion.div
              key="streams"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              {/* Main Active Stream Viewport */}
              <div className="glass-hud hud-corner-brackets overflow-hidden rounded-2xl lg:col-span-8">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090917]">
                  <img
                    src={selectedStream.thumbnail}
                    alt={selectedStream.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F23] via-[#0F0F23]/20 to-transparent" />

                  <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F43F5E] px-2.5 py-1 font-display text-[11px] tracking-widest text-white uppercase shadow-[0_0_16px_rgba(244,63,94,0.7)]">
                      <span className="h-2 w-2 rounded-full bg-white" />
                      LIVE
                    </span>
                    <span className="rounded-md border border-[#22D3EE]/50 bg-[#0F0F23]/80 px-2.5 py-1 text-xs font-semibold text-[#22D3EE] backdrop-blur-md">
                      {selectedStream.fps}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-md border border-[#7C3AED]/50 bg-[#0F0F23]/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    <Eye className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                    <span>{selectedStream.viewers} watching</span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="text-xs font-bold tracking-widest text-[#A78BFA] uppercase">
                      {selectedStream.category} &bull; {selectedStream.host}
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl text-white sm:text-3xl">
                      {selectedStream.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Channel Selector Sidebar */}
              <div className="flex flex-col gap-3 lg:col-span-4">
                <div className="text-xs font-bold tracking-[0.2em] text-[#22D3EE] uppercase">
                  Active Studio Channels ({LIVE_STREAMS.length})
                </div>
                {LIVE_STREAMS.map((stream) => {
                  const active = selectedStream.id === stream.id;
                  return (
                    <button
                      key={stream.id}
                      type="button"
                      onClick={() => setSelectedStream(stream)}
                      className={`group flex gap-3.5 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        active
                          ? "border-[#22D3EE] bg-[#1E1C35]/95 shadow-[0_0_24px_rgba(34,211,238,0.2)]"
                          : "border-[#7C3AED]/30 bg-[#1E1C35]/45 hover:border-[#A78BFA]"
                      }`}
                    >
                      <div className="relative h-18 w-26 shrink-0 overflow-hidden rounded-lg">
                        <img
                          src={stream.thumbnail}
                          alt={stream.title}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                          <Play className="h-5 w-5 text-white" />
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[#F43F5E]">
                          <span>{stream.category}</span>
                          <span className="text-[#94A3B8]">{stream.viewers}</span>
                        </div>
                        <div className="mt-1 line-clamp-2 font-display text-sm text-white">
                          {stream.title}
                        </div>
                      </div>
                    </button>
                  );
                })}

                <Link
                  href="/portfolio"
                  className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#7C3AED]/60 bg-[#7C3AED]/20 font-display text-xs tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#7C3AED]"
                >
                  <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Game &amp; VR Portfolio</span>
                </Link>
              </div>
            </motion.div>
          )}

          {activeTab === "leaderboard" && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className="glass-hud mt-10 overflow-hidden rounded-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#7C3AED]/35 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <Trophy className="h-5 w-5 text-[#F43F5E]" aria-hidden="true" />
                  <span className="font-display text-base tracking-wider text-white uppercase">
                    Season 04 // Interactive Warriors Community Ranks
                  </span>
                </div>
                <span className="rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-3 py-1 text-xs font-semibold text-[#22D3EE]">
                  Updated Real-Time
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="border-b border-[#4C1D95]/40 bg-[#0F0F23]/60 text-xs tracking-wider text-[#94A3B8] uppercase">
                    <tr>
                      <th className="px-6 py-3.5">Rank</th>
                      <th className="px-6 py-3.5">Warrior Handle</th>
                      <th className="px-6 py-3.5">Division Tier</th>
                      <th className="px-6 py-3.5">Active Arena</th>
                      <th className="px-6 py-3.5">Win / Score Rate</th>
                      <th className="px-6 py-3.5 text-right">Season XP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#4C1D95]/30">
                    {LEADERBOARD.map((row) => (
                      <tr
                        key={row.rank}
                        className="transition-colors hover:bg-[#7C3AED]/15"
                      >
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-display text-sm ${
                              row.rank === 1
                                ? "bg-[#F43F5E] text-white shadow-[0_0_16px_rgba(244,63,94,0.5)]"
                                : row.rank <= 3
                                ? "bg-[#7C3AED]/40 text-white"
                                : "bg-[#0F0F23] text-[#94A3B8]"
                            }`}
                          >
                            0{row.rank}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-display text-base text-white">
                          {row.handle}
                        </td>
                        <td className="px-6 py-4">
                          <span className="rounded-md border border-[#A78BFA]/35 bg-[#7C3AED]/20 px-2.5 py-1 text-xs font-semibold text-[#A78BFA]">
                            {row.tier}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-[#CBD5E1]">{row.arena}</td>
                        <td className="px-6 py-4 font-semibold text-[#22D3EE]">
                          {row.winRate}
                        </td>
                        <td className="px-6 py-4 text-right font-display text-base text-white">
                          {row.xp}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === "rewards" && (
            <motion.div
              key="rewards"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: STUDIO_EASE }}
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {REWARDS.map((rew) => {
                const isClaimed = claimedCode === rew.code;
                return (
                  <div
                    key={rew.id}
                    className="glass-hud hud-corner-brackets neon-ring-hover flex flex-col rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-md border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#22D3EE] uppercase">
                        {rew.tier}
                      </span>
                      <Sparkles className="h-5 w-5 text-[#F43F5E]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-xl text-white uppercase">
                      {rew.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-[#94A3B8]">
                      {rew.desc}
                    </p>
                    <div className="mt-4 rounded-xl border border-[#7C3AED]/35 bg-[#0F0F23]/75 px-3.5 py-2.5 text-xs font-semibold text-[#A78BFA]">
                      {rew.xpRequired}
                    </div>
                    <div className="mt-5">
                      {rew.code === "CONSULT" ? (
                        <Link
                          href="/contact"
                          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#7C3AED] bg-[#7C3AED]/20 font-display text-xs tracking-[0.12em] text-white uppercase hover:bg-[#7C3AED]"
                        >
                          <span>Book Free Audit</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      ) : isClaimed ? (
                        <button
                          type="button"
                          onClick={openCart}
                          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/20 font-display text-xs tracking-[0.12em] text-emerald-300 uppercase cursor-pointer"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          <span>{rew.code} Active — Open Cart</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleClaimReward(rew.code)}
                          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] font-display text-xs tracking-[0.12em] text-white uppercase hover:brightness-110 cursor-pointer"
                        >
                          <span>Claim Code: {rew.code}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
