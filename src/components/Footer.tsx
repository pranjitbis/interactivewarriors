"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  Send,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { STUDIO_INFO } from "@/data/studio";
import { SERVICES } from "@/data/services";

export function Footer() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;
    setSubmitted(true);
    setTimeout(() => {
      setFormState({ name: "", email: "", message: "" });
    }, 300);
  };

  return (
    <footer className="relative border-t border-[#4C1D95]/55 bg-[#090917]">
      <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto w-full max-w-[1600px] px-4 py-16 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Interactive Warriors Virtual Lobby">
              <BrandLogo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              {STUDIO_INFO.footerTagline} Building futuristic VR/AR portals,
              Unity &amp; Unreal games, high-speed web &amp; mobile platforms,
              UI/UX design systems, and 8K digital art.
            </p>

            <div className="mt-6 space-y-3 text-sm text-[#CBD5E1]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F43F5E]" aria-hidden="true" />
                <span>{STUDIO_INFO.addressFull}</span>
              </div>
              <a
                href={STUDIO_INFO.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                <span>{STUDIO_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                <span>{STUDIO_INFO.email}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {STUDIO_INFO.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#7C3AED]/40 bg-[#1E1C35]/70 px-3 py-1.5 text-xs font-semibold text-[#CBD5E1] transition-all hover:border-[#F43F5E] hover:bg-[#F43F5E] hover:text-white"
                >
                  <span>{social.name}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Portals */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm tracking-[0.18em] text-[#22D3EE] uppercase">
              Studio Portals
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: "Virtual Lobby", href: "/" },
                { label: "Our Products (3D)", href: "/products" },
                { label: "Our Portfolio", href: "/portfolio" },
                { label: "Our Services", href: "/services" },
                { label: "About Studio", href: "/about" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#94A3B8] transition-colors hover:text-[#F43F5E]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Individual Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm tracking-[0.18em] text-[#A78BFA] uppercase">
              Service Portals
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {SERVICES.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[#94A3B8] transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Transmission Form */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm tracking-[0.18em] text-[#F43F5E] uppercase">
              Quick Transmission
            </h3>
            <p className="mt-2 text-xs text-[#94A3B8]">
              Pitch your Game, VR Walkthrough, Web, App, or UI/UX vision.
            </p>

            {submitted ? (
              <div className="glass-hud mt-5 rounded-xl border-emerald-400/40 p-5 text-sm text-emerald-300">
                <div className="flex items-center gap-2 font-semibold text-white">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  <span>Signal Received</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                  Our Gandhinagar studio team will reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-xs font-semibold text-[#22D3EE] underline underline-offset-4 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="mt-4 space-y-2.5">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className="h-10 w-full rounded-xl border border-[#7C3AED]/40 bg-[#1E1C35]/70 px-3.5 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  className="h-10 w-full rounded-xl border border-[#7C3AED]/40 bg-[#1E1C35]/70 px-3.5 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
                />
                <textarea
                  rows={2}
                  placeholder="Describe your mission..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#7C3AED]/40 bg-[#1E1C35]/70 px-3.5 py-2 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] font-display text-xs tracking-[0.14em] text-white uppercase transition-all hover:brightness-110 cursor-pointer"
                >
                  <span>Transmit Brief</span>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#4C1D95]/45 pt-6 text-xs text-[#94A3B8] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {STUDIO_INFO.legalName}. All
            Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="/llms.txt"
              className="text-[#A78BFA] transition-colors hover:text-[#22D3EE]"
            >
              llms.txt
            </a>
            <a
              href="/sitemap.xml"
              className="text-[#A78BFA] transition-colors hover:text-[#22D3EE]"
            >
              sitemap.xml
            </a>
            <span className="hidden text-[#22D3EE] md:inline">
              Desktop Full Immersion &bull; Mobile 3D &bull; VR Ready
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#7C3AED]/50 bg-[#1E1C35] text-white transition-all hover:border-[#F43F5E] hover:bg-[#F43F5E] cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
