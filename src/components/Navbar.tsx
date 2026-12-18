"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Phone,
  Mail,
  Radio,
  Glasses,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { DynamicIcon } from "./IconMap";
import { SERVICES } from "@/data/services";
import { STUDIO_INFO } from "@/data/studio";
import { useCart } from "@/context/CartContext";
import { STUDIO_EASE } from "./MotionPrimitives";

const NAV_LINKS = [
  { label: "Virtual Lobby", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { itemCount, openCart, toastMessage } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesHover, setServicesHover] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesHover(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* HUD Telemetry Top Bar */}
      <div className="hidden border-b border-[#4C1D95]/50 bg-[#090917]/95 lg:block">
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-4 py-2 text-xs text-[#94A3B8] sm:px-6 lg:px-10 xl:px-14">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2 font-semibold tracking-wider text-[#22D3EE] uppercase">
              <Radio className="h-3.5 w-3.5" aria-hidden="true" />
              <span>VR Control Room // Online</span>
            </span>
            <a
              href={STUDIO_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              <span>{STUDIO_INFO.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              <span>{STUDIO_INFO.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#CBD5E1]">
              <Glasses className="h-3.5 w-3.5 text-[#F43F5E]" aria-hidden="true" />
              <span>
                Promo{" "}
                <strong className="font-bold text-[#F43F5E]">WARRIOR10</strong>{" "}
                for 10% off 3D UI/UX &amp; Art
              </span>
            </span>
            <Link
              href="/products"
              className="font-semibold text-[#22D3EE] underline decoration-[#7C3AED] underline-offset-4 transition-colors hover:text-white"
            >
              Enter Store
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky VR Control Navbar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[#7C3AED]/45 bg-[#0F0F23]/90 backdrop-blur-xl shadow-[0_10px_40px_rgba(4,3,18,0.8)]"
            : "border-b border-[#4C1D95]/35 bg-[#0F0F23]/75 backdrop-blur-lg"
        }`}
      >
        <div className="mx-auto flex h-20 w-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-14">
          <Link href="/" aria-label="Interactive Warriors Virtual Lobby">
            <BrandLogo />
          </Link>

          {/* Desktop Portal Navigation */}
          <nav
            className="hidden items-center gap-1 rounded-2xl border border-[#7C3AED]/30 bg-[#1E1C35]/55 px-2 py-1.5 backdrop-blur-md lg:flex"
            aria-label="Main Portal Navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesHover(true)}
                    onMouseLeave={() => setServicesHover(false)}
                  >
                    <Link
                      href={item.href}
                      className={`relative inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold tracking-wide transition-colors ${
                        active
                          ? "text-white"
                          : "text-[#CBD5E1] hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active-portal"
                          className="absolute inset-0 rounded-xl border border-[#7C3AED]/70 bg-[#7C3AED]/30 shadow-[0_0_20px_rgba(124,58,237,0.35)]"
                          transition={{ duration: 0.28, ease: STUDIO_EASE }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                      <ChevronDown
                        className={`relative z-10 h-3.5 w-3.5 transition-transform duration-200 ${
                          servicesHover ? "rotate-180 text-[#22D3EE]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </Link>

                    {/* Futuristic Mega HUD Dropdown for all 9 Individual Services */}
                    <AnimatePresence>
                      {servicesHover && (
                        <motion.div
                          initial={{ opacity: 0, y: 12, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: STUDIO_EASE }}
                          className="glass-hud-strong absolute top-full left-1/2 z-50 mt-3 w-[740px] -translate-x-1/2 rounded-2xl p-4"
                        >
                          <div className="mb-3 flex items-center justify-between border-b border-[#7C3AED]/35 px-2 pb-2.5">
                            <span className="font-display text-xs tracking-[0.2em] text-[#22D3EE] uppercase">
                              9 Dedicated Service Portals + AI Recommender
                            </span>
                            <Link
                              href="/services"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#A78BFA] hover:text-white"
                            >
                              <span>Open Services Hub</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#F43F5E]" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {SERVICES.map((svc) => (
                              <Link
                                key={svc.slug}
                                href={`/services/${svc.slug}`}
                                className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-[#7C3AED]/55 hover:bg-[#1E1C35]/90"
                              >
                                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#7C3AED]/45 bg-[#0F0F23] text-[#A78BFA] transition-colors group-hover:border-[#F43F5E] group-hover:bg-[#F43F5E] group-hover:text-white">
                                  <DynamicIcon
                                    name={svc.icon}
                                    className="h-4 w-4"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <div className="truncate font-display text-xs tracking-wide text-white uppercase group-hover:text-[#22D3EE]">
                                    {svc.shortTitle}
                                  </div>
                                  <div className="line-clamp-1 text-[11px] text-[#94A3B8]">
                                    {svc.category}
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-xl px-4 py-2 text-sm font-semibold tracking-wide transition-colors ${
                    active ? "text-white" : "text-[#CBD5E1] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-portal"
                      className="absolute inset-0 rounded-xl border border-[#7C3AED]/70 bg-[#7C3AED]/30 shadow-[0_0_20px_rgba(124,58,237,0.35)]"
                      transition={{ duration: 0.28, ease: STUDIO_EASE }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right HUD Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openCart}
              aria-label="Open Digital Store Cart"
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#7C3AED]/45 bg-[#1E1C35]/75 text-white transition-all hover:border-[#22D3EE] hover:shadow-[0_0_18px_rgba(34,211,238,0.35)] cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F43F5E] px-1 text-[11px] font-bold text-white shadow-[0_0_14px_rgba(244,63,94,0.75)]"
                >
                  {itemCount}
                </motion.span>
              )}
            </button>

            <Link
              href="/contact"
              className="hidden h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-5 font-display text-xs tracking-[0.12em] text-white uppercase shadow-[0_0_24px_rgba(244,63,94,0.38)] transition-all hover:brightness-110 sm:inline-flex"
            >
              <span>Launch Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#7C3AED]/45 bg-[#1E1C35]/80 text-white transition-colors hover:border-[#F43F5E] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Glass HUD Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: STUDIO_EASE }}
              className="overflow-hidden border-t border-[#7C3AED]/40 bg-[#0F0F23]/98 backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-5">
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);
                  if (item.hasDropdown) {
                    return (
                      <div key={item.href} className="flex flex-col">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            className={`flex-1 rounded-xl px-3.5 py-3 text-base font-semibold ${
                              active ? "text-[#22D3EE]" : "text-white"
                            }`}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              setMobileServicesOpen((prev) => !prev)
                            }
                            aria-label="Toggle Services Submenu"
                            className="flex h-11 w-11 items-center justify-center rounded-xl text-[#A78BFA] hover:text-white cursor-pointer"
                          >
                            <ChevronDown
                              className={`h-5 w-5 transition-transform ${
                                mobileServicesOpen
                                  ? "rotate-180 text-[#F43F5E]"
                                  : ""
                              }`}
                            />
                          </button>
                        </div>
                        <AnimatePresence>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="ml-3 flex flex-col gap-1 overflow-hidden border-l border-[#7C3AED]/40 pl-3 pb-2"
                            >
                              {SERVICES.map((svc) => (
                                <Link
                                  key={svc.slug}
                                  href={`/services/${svc.slug}`}
                                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-[#CBD5E1] hover:bg-[#1E1C35] hover:text-white"
                                >
                                  <DynamicIcon
                                    name={svc.icon}
                                    className="h-4 w-4 text-[#F43F5E]"
                                  />
                                  <span>{svc.title}</span>
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`rounded-xl px-3.5 py-3 text-base font-semibold transition-colors ${
                        active
                          ? "border border-[#7C3AED]/50 bg-[#7C3AED]/20 text-[#22D3EE]"
                          : "text-white hover:bg-[#1E1C35]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <div className="mt-4 border-t border-[#4C1D95]/50 pt-4">
                  <Link
                    href="/contact"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] font-display text-sm tracking-[0.14em] text-white uppercase"
                  >
                    <span>Launch Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 16, x: "-50%" }}
            role="status"
            aria-live="polite"
            className="glass-hud-strong fixed bottom-6 left-1/2 z-[70] flex items-center gap-3 rounded-xl border-[#22D3EE]/50 px-5 py-3 text-sm font-semibold text-white"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
