"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  CalendarClock,
  Table2,
  BookOpenCheck,
  ArrowUpRight,
} from "lucide-react";
import { HOME_FAQS, LAST_UPDATED_LABEL, buildFaqSchema } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { SectionHeader, STUDIO_EASE } from "./MotionPrimitives";

const COMPARISON_ROWS = [
  {
    criterion: "Best For",
    customBuild: "Founders & enterprises launching original Web, App, Game, or VR products",
    digitalStore: "Designers, indie devs & studios needing instant UI/UX kits or 8K art",
    dedicatedPod: "Funded teams scaling multi-month games, SaaS, or AI pipelines",
  },
  {
    criterion: "Starting Price (INR)",
    customBuild: "₹45,000 – ₹2,50,000+ (scope-based fixed milestones)",
    digitalStore: "₹1,299 (Personal) / ₹3,999 – ₹6,499 (Commercial Studio)",
    dedicatedPod: "₹1,80,000 / month per senior multidisciplinary pod",
  },
  {
    criterion: "Typical Turnaround",
    customBuild: "2–4 weeks (prototype) / 6–12 weeks (full launch)",
    digitalStore: "Instant download immediately after checkout",
    dedicatedPod: "Weekly production sprint builds & LiveOps releases",
  },
  {
    criterion: "IP & Source Ownership",
    customBuild: "100% client-owned source code, 3D rigs & Figma files",
    digitalStore: "Royalty-free Personal or unlimited Commercial license",
    dedicatedPod: "100% client-owned repository & architecture docs",
  },
];

export function GeoKnowledgeSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="geo-knowledge-heading"
      className="border-b border-[#4C1D95]/45 bg-[#0B0B1D] py-20 lg:py-28"
    >
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Direct 40–60 Word Answer Block + Freshness Signal */}
        <div className="glass-hud hud-corner-brackets rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#7C3AED]/35 pb-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#22D3EE] uppercase">
              <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
              <span>Studio Facts &amp; Direct Answers</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7C3AED]/45 bg-[#0F0F23]/80 px-3 py-1 text-[11px] font-semibold text-[#A78BFA]">
              <CalendarClock className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span>Last updated: {LAST_UPDATED_LABEL}</span>
            </span>
          </div>

          <h2
            id="geo-knowledge-heading"
            className="mt-5 font-display text-2xl text-white uppercase sm:text-3xl"
          >
            What Is Interactive Warriors Studio Private Limited?
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Interactive Warriors Studio Private Limited is a creative technology
            company in Gandhinagar, Gujarat, India that builds Unity and Unreal
            Engine games, 90Hz AR/VR architectural walkthroughs, Next.js web
            platforms, Flutter and React Native mobile apps, and AI automation
            agents—while operating a direct digital store selling commercial
            Figma UI/UX design systems and 8K digital artwork.
          </p>
        </div>

        {/* High-Citation Comparison Table */}
        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#A78BFA] uppercase">
                <Table2 className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>Engagement Comparison</span>
              </div>
              <h3 className="mt-2 font-display text-2xl text-white uppercase sm:text-3xl">
                Custom Studio Build vs Ready-Made Digital Store vs Dedicated Pod
              </h3>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#22D3EE] uppercase hover:underline"
            >
              <span>Explore All 9 Service Pages</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="glass-hud mt-6 overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="border-b border-[#7C3AED]/40 bg-[#090917]/80 text-xs tracking-wider text-[#22D3EE] uppercase">
                  <tr>
                    <th className="px-6 py-4">Criterion</th>
                    <th className="px-6 py-4">Custom Studio Build</th>
                    <th className="px-6 py-4">UI/UX &amp; Art Store (/products)</th>
                    <th className="px-6 py-4">Dedicated Studio Pod</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#4C1D95]/30">
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.criterion}
                      className="transition-colors hover:bg-[#7C3AED]/10"
                    >
                      <td className="px-6 py-4 font-display text-xs tracking-wider text-white uppercase">
                        {row.criterion}
                      </td>
                      <td className="px-6 py-4 text-[#CBD5E1]">{row.customBuild}</td>
                      <td className="px-6 py-4 text-[#CBD5E1]">{row.digitalStore}</td>
                      <td className="px-6 py-4 text-[#CBD5E1]">{row.dedicatedPod}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-[#7C3AED]/35 bg-[#090917]/85 px-6 py-4 text-xs leading-relaxed text-[#CBD5E1]">
              <strong className="text-[#F43F5E] uppercase">Bottom line:</strong>{" "}
              Choose the <strong>Digital Store</strong> for immediate Figma UI
              systems and 8K art starting at ₹1,299; choose a{" "}
              <strong>Custom Studio Build</strong> for fixed-scope Web, App, Game,
              or VR launches; choose a <strong>Dedicated Pod</strong> when you need
              continuous multi-discipline shipping every week.
            </div>
          </div>
        </div>

        {/* Homepage FAQ Section (Paired 1:1 with FAQPage JSON-LD) */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Frequently Asked Questions"
              title="Direct Studio"
              highlight="Answers"
              description="Clear pricing, timelines, licensing, and Gandhinagar studio details verified for founders and technical buyers."
            />
          </div>
          <div className="space-y-3 lg:col-span-7">
            {HOME_FAQS.map((faq, idx) => {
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
                      aria-hidden="true"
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
  );
}
