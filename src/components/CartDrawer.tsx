"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Tag,
  ShieldCheck,
  CheckCircle2,
  Download,
  CreditCard,
  ArrowRight,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/data/products";
import { STUDIO_EASE } from "./MotionPrimitives";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    couponCode,
    discountPercent,
    applyCoupon,
    removeCoupon,
    subtotal,
    discountAmount,
    total,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<
    "cart" | "checkout" | "confirmed"
  >("cart");
  const [buyerInfo, setBuyerInfo] = useState({
    name: "",
    email: "",
    paymentMethod: "upi",
  });
  const [orderId, setOrderId] = useState("");

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput("");
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerInfo.name || !buyerInfo.email) return;
    setOrderId(`IW-${Math.floor(100000 + Math.random() * 900000)}`);
    setCheckoutStep("confirmed");
    clearCart();
  };

  const handleClose = () => {
    closeCart();
    setTimeout(() => {
      if (checkoutStep === "confirmed") setCheckoutStep("cart");
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[60] bg-[#060512]/80 backdrop-blur-md"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: STUDIO_EASE }}
            aria-label="Shopping Cart"
            className="fixed top-0 right-0 bottom-0 z-[65] flex w-full max-w-md flex-col border-l border-[#7C3AED]/45 bg-[#121129]/96 backdrop-blur-2xl shadow-[-24px_0_60px_rgba(4,3,18,0.9)]"
          >
            <div className="flex items-center justify-between border-b border-[#4C1D95]/55 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                <h2 className="font-display text-lg tracking-wider text-white uppercase">
                  {checkoutStep === "cart" && "Virtual Vault Cart"}
                  {checkoutStep === "checkout" && "Instant Checkout"}
                  {checkoutStep === "confirmed" && "Assets Unlocked"}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close Cart"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#7C3AED]/45 bg-[#1E1C35] text-[#CBD5E1] transition-colors hover:border-[#F43F5E] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkoutStep === "confirmed" ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <span className="mt-5 rounded-full border border-[#7C3AED]/50 bg-[#1E1C35] px-3.5 py-1 text-xs font-semibold tracking-widest text-[#22D3EE] uppercase">
                    Order ID: {orderId}
                  </span>
                  <h3 className="mt-4 font-display text-2xl text-white uppercase">
                    Digital Vault Unlocked
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#94A3B8]">
                    Download links and commercial certificate have been sent to{" "}
                    <span className="text-white">{buyerInfo.email}</span>.
                  </p>
                  <div className="glass-hud mt-6 w-full rounded-xl p-4 text-left text-xs text-[#CBD5E1]">
                    <div className="flex items-center gap-2 font-semibold text-white">
                      <Download className="h-4 w-4 text-[#22D3EE]" />
                      <span>Instant Access Bundle Ready</span>
                    </div>
                    <p className="mt-1.5 text-[#94A3B8]">
                      Includes full Figma, layered PSD, 8K masters, and lifetime
                      studio updates.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutStep("cart");
                      closeCart();
                    }}
                    className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] font-display text-xs tracking-[0.14em] text-white uppercase cursor-pointer"
                  >
                    Return to Portal
                  </button>
                </div>
              ) : checkoutStep === "checkout" ? (
                <form
                  id="studio-checkout-form"
                  onSubmit={handleCompleteOrder}
                  className="space-y-4"
                >
                  <button
                    type="button"
                    onClick={() => setCheckoutStep("cart")}
                    className="text-xs font-semibold text-[#22D3EE] hover:underline cursor-pointer"
                  >
                    &larr; Back to Cart Items
                  </button>

                  <div className="glass-hud rounded-xl p-4">
                    <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                      <span>Vault Items ({items.length})</span>
                      <span className="font-display text-lg text-white">
                        {formatINR(total)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                      Full Name / Studio Name
                    </label>
                    <input
                      type="text"
                      required
                      value={buyerInfo.name}
                      onChange={(e) =>
                        setBuyerInfo({ ...buyerInfo, name: e.target.value })
                      }
                      placeholder="e.g., Aarav Sharma"
                      className="h-11 w-full rounded-xl border border-[#7C3AED]/45 bg-[#1E1C35]/80 px-3.5 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                      Delivery Email
                    </label>
                    <input
                      type="email"
                      required
                      value={buyerInfo.email}
                      onChange={(e) =>
                        setBuyerInfo({ ...buyerInfo, email: e.target.value })
                      }
                      placeholder="you@studio.com"
                      className="h-11 w-full rounded-xl border border-[#7C3AED]/45 bg-[#1E1C35]/80 px-3.5 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                      Payment Channel
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { id: "upi", label: "UPI / Razorpay" },
                        { id: "card", label: "Card / Stripe" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setBuyerInfo({
                              ...buyerInfo,
                              paymentMethod: opt.id,
                            })
                          }
                          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-semibold transition-all cursor-pointer ${
                            buyerInfo.paymentMethod === opt.id
                              ? "border-[#22D3EE] bg-[#7C3AED]/30 text-white"
                              : "border-[#7C3AED]/35 bg-[#1E1C35]/60 text-[#94A3B8] hover:text-white"
                          }`}
                        >
                          <CreditCard className="h-4 w-4 text-[#F43F5E]" />
                          <span>{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </form>
              ) : items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="glass-hud flex h-16 w-16 items-center justify-center rounded-2xl text-[#A78BFA]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-xl text-white uppercase">
                    Vault is Empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#94A3B8]">
                    Inspect our UI/UX design systems, game HUD kits, and 8K
                    cyberpunk digital art in 3D VR View.
                  </p>
                  <Link
                    href="/products"
                    onClick={closeCart}
                    className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-6 font-display text-xs tracking-[0.14em] text-white uppercase"
                  >
                    <span>Explore 3D Store</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => {
                    const unitPrice =
                      item.license === "commercial"
                        ? item.product.priceCommercial
                        : item.product.pricePersonal;
                    return (
                      <div
                        key={`${item.product.id}-${item.license}`}
                        className="glass-hud flex gap-3.5 rounded-xl p-3.5"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.title}
                          className="h-20 w-20 shrink-0 rounded-lg border border-[#7C3AED]/40 object-cover"
                        />
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/products/${item.product.slug}`}
                                onClick={closeCart}
                                className="line-clamp-1 font-display text-sm text-white uppercase hover:text-[#22D3EE]"
                              >
                                {item.product.title}
                              </Link>
                              <button
                                type="button"
                                onClick={() =>
                                  removeFromCart(item.product.id, item.license)
                                }
                                aria-label="Remove Item"
                                className="text-[#94A3B8] hover:text-[#F43F5E] cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <span className="mt-1 inline-block rounded bg-[#7C3AED]/25 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#A78BFA] uppercase">
                              {item.license} license
                            </span>
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-lg border border-[#7C3AED]/40 bg-[#0F0F23]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.license,
                                    -1
                                  )
                                }
                                aria-label="Decrease Quantity"
                                className="flex h-7 w-7 items-center justify-center text-[#CBD5E1] hover:text-white cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold text-white">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.license,
                                    1
                                  )
                                }
                                aria-label="Increase Quantity"
                                className="flex h-7 w-7 items-center justify-center text-[#CBD5E1] hover:text-white cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-display text-base text-white">
                              {formatINR(unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Promo Box */}
                  <div className="rounded-xl border border-[#7C3AED]/40 bg-[#0F0F23]/80 p-3.5">
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#A78BFA]" />
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          placeholder="Promo (WARRIOR10 / STUDIO20)"
                          className="h-9 w-full rounded-lg border border-[#7C3AED]/40 bg-[#1E1C35] pl-8 pr-3 text-xs text-white placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none uppercase"
                        />
                      </div>
                      <button
                        type="submit"
                        className="h-9 rounded-lg border border-[#F43F5E] bg-[#F43F5E]/20 px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#F43F5E] cursor-pointer"
                      >
                        Apply
                      </button>
                    </form>
                    {couponCode && (
                      <div className="mt-2 flex items-center justify-between text-xs text-emerald-400">
                        <span>
                          {couponCode} ({discountPercent}% off unlocked)
                        </span>
                        <button
                          type="button"
                          onClick={removeCoupon}
                          className="text-[#94A3B8] underline hover:text-white cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                    {couponFeedback && !couponCode && (
                      <p
                        className={`mt-2 text-xs ${
                          couponFeedback.ok
                            ? "text-emerald-400"
                            : "text-amber-400"
                        }`}
                      >
                        {couponFeedback.message}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && checkoutStep !== "confirmed" && (
              <div className="border-t border-[#4C1D95]/55 bg-[#090917]/95 px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#94A3B8]">
                    <span>Subtotal</span>
                    <span className="text-white">{formatINR(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Discount ({couponCode})</span>
                      <span>-{formatINR(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#94A3B8]">
                    <span>Virtual Delivery</span>
                    <span className="text-[#22D3EE]">Instant Download</span>
                  </div>
                  <div className="flex justify-between border-t border-[#4C1D95]/50 pt-2.5 font-display text-lg text-white uppercase">
                    <span>Total Payable</span>
                    <span className="text-[#F43F5E]">{formatINR(total)}</span>
                  </div>
                </div>

                {checkoutStep === "cart" ? (
                  <button
                    type="button"
                    onClick={() => setCheckoutStep("checkout")}
                    className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] font-display text-xs tracking-[0.14em] text-white uppercase shadow-[0_0_24px_rgba(244,63,94,0.4)] transition-all hover:brightness-110 cursor-pointer"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="studio-checkout-form"
                    className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] font-display text-xs tracking-[0.14em] text-white uppercase shadow-[0_0_24px_rgba(244,63,94,0.4)] transition-all hover:brightness-110 cursor-pointer"
                  >
                    <span>Pay {formatINR(total)} &amp; Unlock</span>
                    <ShieldCheck className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
