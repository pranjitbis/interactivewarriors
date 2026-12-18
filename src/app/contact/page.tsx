"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Upload,
  CheckCircle2,
  ExternalLink,
  X,
  Sparkles,
} from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { SERVICES } from "@/data/services";
import { FadeIn, STUDIO_EASE } from "@/components/MotionPrimitives";

const BUDGET_RANGES = [
  "Under ₹1L",
  "₹1L – ₹3L",
  "₹3L – ₹8L",
  "₹8L+",
  "Custom Digital Art / UI License",
];

function ContactFormInner() {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "Web Development",
  ]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const svcParam = searchParams.get("service");
    if (svcParam) {
      setSelectedTopics([svcParam]);
    }
  }, [searchParams]);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList) return;
    setFiles((prev) => [...prev, ...Array.from(fileList).map((f) => f.name)]);
  };

  const removeFile = (fname: string) => {
    setFiles((prev) => prev.filter((f) => f !== fname));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const topicOptions = [
    ...SERVICES.map((s) => s.title),
    "UI/UX & Digital Art Products",
  ];

  return (
    <div className="glass-hud-strong hud-corner-brackets rounded-2xl p-6 sm:p-8 lg:p-10">
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: STUDIO_EASE }}
          className="flex flex-col items-center py-14 text-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/15 text-emerald-400">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h2 className="mt-5 font-display text-3xl text-white uppercase">
            Transmission Confirmed
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
            Thank you, <strong className="text-white">{name}</strong>. Our
            studio producers have logged your brief for{" "}
            <strong className="text-[#22D3EE]">
              {selectedTopics.join(", ") || "your project"}
            </strong>{" "}
            and will reply to <strong className="text-white">{email}</strong>{" "}
            within 24 business hours.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setPhone("");
              setMessage("");
              setFiles([]);
            }}
            className="mt-8 inline-flex h-11 items-center rounded-xl border border-[#7C3AED] bg-[#7C3AED]/20 px-6 font-display text-xs tracking-[0.14em] text-white uppercase hover:bg-[#7C3AED] cursor-pointer"
          >
            Send Another Inquiry
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h2 className="font-display text-2xl text-white uppercase sm:text-3xl">
              Mission Inquiry Deck
            </h2>
            <p className="mt-1.5 text-sm text-[#94A3B8]">
              Share your target platform, timeline, and reference docs — our
              engineers respond within 1 business day.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase"
              >
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="h-11 w-full rounded-xl border border-[#7C3AED]/45 bg-[#0F0F23]/80 px-4 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase"
              >
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="h-11 w-full rounded-xl border border-[#7C3AED]/45 bg-[#0F0F23]/80 px-4 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-phone"
                className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase"
              >
                Phone / WhatsApp Number
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="h-11 w-full rounded-xl border border-[#7C3AED]/45 bg-[#0F0F23]/80 px-4 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-budget"
                className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase"
              >
                Estimated Budget Range
              </label>
              <select
                id="contact-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#7C3AED]/45 bg-[#0F0F23]/80 px-4 text-sm text-white focus:border-[#22D3EE] focus:outline-none cursor-pointer"
              >
                {BUDGET_RANGES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
              Select Services / Portals
            </label>
            <div className="flex flex-wrap gap-2">
              {topicOptions.map((topic) => {
                const active = selectedTopics.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "border-[#F43F5E] bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] text-white shadow-[0_0_16px_rgba(244,63,94,0.3)]"
                        : "border-[#7C3AED]/40 bg-[#0F0F23]/75 text-[#CBD5E1] hover:border-[#22D3EE] hover:text-white"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase"
            >
              Project Brief &amp; Objectives *
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your platform, target launch timeline, key features, or art direction..."
              className="w-full rounded-xl border border-[#7C3AED]/45 bg-[#0F0F23]/80 p-4 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
              Attach Brief / Reference Deck (Optional)
            </label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#7C3AED]/60 bg-[#0F0F23]/60 px-4 py-6 text-center transition-colors hover:border-[#22D3EE]">
              <Upload className="h-5 w-5 text-[#22D3EE]" />
              <span className="mt-2 text-xs font-semibold text-white">
                Click to upload PDF, Figma brief, or reference art
              </span>
              <span className="mt-0.5 text-[11px] text-[#94A3B8]">
                PDF, PNG, JPG, ZIP up to 25MB
              </span>
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {files.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {files.map((fname) => (
                  <span
                    key={fname}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#7C3AED]/50 bg-[#1E1C35] px-3 py-1 text-xs text-white"
                  >
                    <span className="max-w-[180px] truncate">{fname}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(fname)}
                      aria-label={`Remove ${fname}`}
                      className="text-[#94A3B8] hover:text-[#F43F5E] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] font-display text-sm tracking-[0.14em] text-white uppercase shadow-[0_0_28px_rgba(244,63,94,0.4)] transition-all hover:brightness-110 cursor-pointer"
          >
            <span>Transmit Project Inquiry</span>
            <Send className="h-4 w-4" />
          </button>
        </form>
      )}
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-[#0F0F23]">
      <section className="bg-metaverse-glow relative border-b border-[#4C1D95]/50 py-16 lg:py-24">
        <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/55 bg-[#7C3AED]/15 px-3.5 py-1 text-[11px] font-bold tracking-[0.22em] text-[#22D3EE] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Connect With Control Room</span>
            </div>
            <h1 className="mt-4 font-display text-4xl leading-tight text-white uppercase sm:text-5xl lg:text-6xl">
              Contact{" "}
              <span className="bg-gradient-to-r from-[#A78BFA] via-[#F43F5E] to-[#22D3EE] bg-clip-text text-transparent">
                Us
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
              Reach <strong className="text-white">{STUDIO_INFO.legalName}</strong>{" "}
              directly for Games, VR Walkthroughs, Web &amp; Mobile Platforms,
              AI Agents, or custom UI/UX &amp; Digital Art licensing.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="space-y-5 lg:col-span-5">
              <div className="glass-hud hud-corner-brackets rounded-2xl p-7">
                <h2 className="font-display text-2xl text-white uppercase">
                  How We Connect
                </h2>
                <p className="mt-2 text-sm text-[#94A3B8]">
                  Visit our Gandhinagar studio HQ or ping our producers directly.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7C3AED]/50 bg-[#0F0F23] text-[#F43F5E]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold tracking-wider text-[#A78BFA] uppercase">
                        Registered Studio HQ
                      </div>
                      <div className="mt-1 text-sm font-semibold text-white">
                        {STUDIO_INFO.legalName}
                      </div>
                      <div className="mt-0.5 text-sm text-[#CBD5E1]">
                        {STUDIO_INFO.addressFull}
                      </div>
                    </div>
                  </div>

                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="group flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7C3AED]/50 bg-[#0F0F23] text-[#22D3EE] transition-colors group-hover:bg-[#7C3AED] group-hover:text-white">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold tracking-wider text-[#A78BFA] uppercase">
                        Direct Studio Phone
                      </div>
                      <div className="mt-1 font-display text-lg text-white group-hover:text-[#22D3EE]">
                        {STUDIO_INFO.phoneDisplay}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="group flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7C3AED]/50 bg-[#0F0F23] text-[#A78BFA] transition-colors group-hover:bg-[#F43F5E] group-hover:text-white">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold tracking-wider text-[#A78BFA] uppercase">
                        Email Inquiries
                      </div>
                      <div className="mt-1 text-sm font-semibold text-white group-hover:text-[#F43F5E] break-all">
                        {STUDIO_INFO.email}
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7C3AED]/50 bg-[#0F0F23] text-[#22D3EE]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold tracking-wider text-[#A78BFA] uppercase">
                        Studio Hours
                      </div>
                      <div className="mt-1 text-sm text-[#CBD5E1]">
                        {STUDIO_INFO.workingHours}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-[#7C3AED]/35 pt-6">
                  <div className="text-xs font-bold tracking-wider text-[#A78BFA] uppercase">
                    Official Channels
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {STUDIO_INFO.socials.map((s) => (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#7C3AED]/45 bg-[#0F0F23]/80 px-3.5 py-2 text-xs font-semibold text-[#CBD5E1] transition-all hover:border-[#22D3EE] hover:bg-[#7C3AED] hover:text-white"
                      >
                        <span>{s.name}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="glass-hud overflow-hidden rounded-2xl">
                <iframe
                  title="Interactive Warriors Studio Gandhinagar Location"
                  src="https://www.google.com/maps?q=The+Landmark,+Kudasan,+Gandhinagar,+Gujarat+382419&output=embed"
                  className="h-56 w-full border-0 grayscale invert contrast-125 opacity-80"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="glass-hud rounded-2xl p-10 text-sm text-[#94A3B8]">
                    Initializing mission inquiry deck...
                  </div>
                }
              >
                <ContactFormInner />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
