"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ProductItem } from "@/data/products";

export type LicenseType = "personal" | "commercial";

export interface CartItem {
  product: ProductItem;
  license: LicenseType;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: ProductItem, license?: LicenseType) => void;
  removeFromCart: (productId: string, license: LicenseType) => void;
  updateQuantity: (productId: string, license: LicenseType, delta: number) => void;
  clearCart: () => void;
  couponCode: string;
  discountPercent: number;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  total: number;
  toastMessage: string | null;
}

const CartContext = createContext<CartContextValue | null>(null);

const VALID_COUPONS: Record<string, number> = {
  WARRIOR10: 10,
  STUDIO20: 20,
  WELCOME10: 10,
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("iw_studio_cart_v1");
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("iw_studio_cart_v1", JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const addToCart = (product: ProductItem, license: LicenseType = "personal") => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.product.id === product.id && i.license === license
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { product, license, quantity: 1 }];
    });
    showToast(`Added "${product.title.split("—")[0].trim()}" (${license}) to cart`);
    setIsOpen(true);
  };

  const removeFromCart = (productId: string, license: LicenseType) => {
    setItems((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.license === license))
    );
  };

  const updateQuantity = (
    productId: string,
    license: LicenseType,
    delta: number
  ) => {
    setItems((prev) =>
      prev
        .map((i) => {
          if (i.product.id === productId && i.license === license) {
            return { ...i, quantity: i.quantity + delta };
          }
          return i;
        })
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode("");
    setDiscountPercent(0);
  };

  const applyCoupon = (code: string) => {
    const normalized = code.trim().toUpperCase();
    const pct = VALID_COUPONS[normalized];
    if (!pct) {
      return {
        ok: false,
        message: "Invalid code. Try WARRIOR10 or STUDIO20.",
      };
    }
    setCouponCode(normalized);
    setDiscountPercent(pct);
    return {
      ok: true,
      message: `${normalized} applied — ${pct}% studio discount unlocked.`,
    };
  };

  const removeCoupon = () => {
    setCouponCode("");
    setDiscountPercent(0);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => {
    const unit =
      item.license === "commercial"
        ? item.product.priceCommercial
        : item.product.pricePersonal;
    return sum + unit * item.quantity;
  }, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const total = Math.max(0, subtotal - discountAmount);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        couponCode,
        discountPercent,
        applyCoupon,
        removeCoupon,
        itemCount,
        subtotal,
        discountAmount,
        total,
        toastMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
