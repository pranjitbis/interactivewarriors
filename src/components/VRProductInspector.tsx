"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Rotate3d,
  ZoomIn,
  ZoomOut,
  RefreshCcw,
  Glasses,
  Play,
  Layers,
  Sparkles,
} from "lucide-react";
import { ProductItem } from "@/data/products";

const AMBIENT_LIGHTS = [
  { id: "violet", label: "Neon Violet", glow: "rgba(124, 58, 237, 0.45)", border: "#7C3AED" },
  { id: "rose", label: "Cyber Rose", glow: "rgba(244, 63, 94, 0.45)", border: "#F43F5E" },
  { id: "cyan", label: "Hologram Cyan", glow: "rgba(34, 211, 238, 0.42)", border: "#22D3EE" },
] as const;

export function VRProductInspector({
  product,
  activeImage,
}: {
  product: ProductItem;
  activeImage: string;
}) {
  const [rotX, setRotX] = useState(6);
  const [rotY, setRotY] = useState(-10);
  const [zoom, setZoom] = useState(1);
  const [light, setLight] = useState<(typeof AMBIENT_LIGHTS)[number]>(AMBIENT_LIGHTS[0]);
  const [wireframe, setWireframe] = useState(true);
  const [viewMode, setViewMode] = useState<"3d" | "virtual-demo">("3d");
  const [dragging, setDragging] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setRotY((prev) => Math.max(-35, Math.min(35, prev + e.movementX * 0.45)));
    setRotX((prev) => Math.max(-25, Math.min(25, prev - e.movementY * 0.45)));
  };

  const resetView = () => {
    setRotX(6);
    setRotY(-10);
    setZoom(1);
  };

  return (
    <div className="glass-hud hud-corner-brackets overflow-hidden rounded-2xl">
      {/* Top VR HUD Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#7C3AED]/35 bg-[#090917]/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode("3d")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-display text-[11px] tracking-wider uppercase transition-colors cursor-pointer ${
              viewMode === "3d"
                ? "bg-[#7C3AED] text-white"
                : "bg-[#1E1C35] text-[#94A3B8] hover:text-white"
            }`}
          >
            <Rotate3d className="h-3.5 w-3.5" aria-hidden="true" />
            <span>3D Rotate &amp; Inspect</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("virtual-demo")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-display text-[11px] tracking-wider uppercase transition-colors cursor-pointer ${
              viewMode === "virtual-demo"
                ? "bg-[#F43F5E] text-white"
                : "bg-[#1E1C35] text-[#94A3B8] hover:text-white"
            }`}
          >
            <Glasses className="h-3.5 w-3.5" aria-hidden="true" />
            <span>VR Virtual Space Demo</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {AMBIENT_LIGHTS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLight(l)}
              title={`Ambient Light: ${l.label}`}
              aria-label={`Set ambient light to ${l.label}`}
              className={`h-5 w-5 rounded-full border-2 transition-transform cursor-pointer ${
                light.id === l.id ? "scale-115 border-white" : "border-transparent opacity-70 hover:opacity-100"
              }`}
              style={{ backgroundColor: l.border }}
            />
          ))}
          <button
            type="button"
            onClick={() => setWireframe((w) => !w)}
            aria-label="Toggle HUD Grid Overlay"
            className={`ml-1 rounded-md border px-2 py-1 text-[10px] font-bold uppercase cursor-pointer ${
              wireframe
                ? "border-[#22D3EE] bg-[#22D3EE]/15 text-[#22D3EE]"
                : "border-[#7C3AED]/40 text-[#94A3B8]"
            }`}
          >
            HUD Grid
          </button>
        </div>
      </div>

      {/* Interactive 3D / Virtual Demo Stage */}
      {viewMode === "3d" ? (
        <div
          onPointerDown={() => setDragging(true)}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
          onPointerMove={handlePointerMove}
          style={{
            perspective: 1100,
            background: `radial-gradient(circle at 50% 45%, ${light.glow}, #090917 72%)`,
          }}
          className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden select-none ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {wireframe && (
            <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-65" />
          )}

          {/* 3D Floating Asset Plane */}
          <motion.div
            animate={{ rotateX: rotX, rotateY: rotY, scale: zoom }}
            transition={{ type: "spring", stiffness: 180, damping: 22 }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative w-[82%] max-w-[600px] overflow-hidden rounded-xl border-2 shadow-[0_32px_70px_rgba(0,0,0,0.8)]"
          >
            <img
              src={activeImage}
              alt={product.title}
              draggable={false}
              className="aspect-[16/10] w-full object-cover"
              style={{ borderColor: light.border }}
            />
            {wireframe && (
              <div className="pointer-events-none absolute inset-0 border border-[#22D3EE]/35">
                <div className="absolute top-2.5 left-2.5 rounded bg-[#0F0F23]/80 px-2 py-0.5 font-mono text-[10px] text-[#22D3EE]">
                  X:{Math.round(rotX)}° Y:{Math.round(rotY)}° Z:{zoom.toFixed(2)}x
                </div>
                <div className="absolute right-2.5 bottom-2.5 rounded bg-[#0F0F23]/80 px-2 py-0.5 font-mono text-[10px] text-[#A78BFA]">
                  {product.resolution}
                </div>
              </div>
            )}
          </motion.div>

          {/* Drag Hint */}
          <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-[#7C3AED]/45 bg-[#0F0F23]/85 px-3 py-1 text-[11px] font-medium text-[#CBD5E1] backdrop-blur-md">
            Drag to rotate 3D preview &bull; Use controls below to inspect
          </div>
        </div>
      ) : (
        /* Virtual Space Demo Viewport */
        <div
          className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden p-5 sm:p-7"
          style={{
            background: `radial-gradient(ellipse at 50% 20%, ${light.glow}, #090917 75%)`,
          }}
        >
          <div className="bg-metaverse-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative z-10 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/50 bg-[#0F0F23]/80 px-3 py-1 font-semibold text-[#22D3EE]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>VR SPATIAL DEMO ROOM // 90HZ</span>
            </span>
            <span className="font-mono text-[#A78BFA]">{product.version}</span>
          </div>

          <div className="relative z-10 mx-auto my-auto grid w-full max-w-2xl grid-cols-1 items-center gap-4 sm:grid-cols-12">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="overflow-hidden rounded-xl border border-[#22D3EE]/60 shadow-[0_0_32px_rgba(34,211,238,0.28)] sm:col-span-7"
            >
              <img
                src={activeImage}
                alt={product.title}
                className="aspect-[16/10] w-full object-cover"
              />
            </motion.div>
            <div className="glass-hud rounded-xl p-4 sm:col-span-5">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#F43F5E] uppercase">
                <Play className="h-3.5 w-3.5" />
                <span>Spatial Layer Breakdown</span>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-[#CBD5E1]">
                {product.formats.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5 text-[#22D3EE]" />
                    <span>{f} — Verified Ready</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 border-t border-[#7C3AED]/40 pt-2.5 font-mono text-[10px] text-[#94A3B8]">
                Archive: {product.fileSize} &bull; Instant License Unlock
              </div>
            </div>
          </div>

          <div className="relative z-10 text-center text-[11px] font-semibold tracking-widest text-[#94A3B8] uppercase">
            Simulated VR Spatial Viewport &bull; Interactive Warriors Studio
          </div>
        </div>
      )}

      {/* Bottom Interactive Inspection Controls */}
      {viewMode === "3d" && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#7C3AED]/35 bg-[#090917]/90 px-4 py-3 text-xs">
          <div className="flex flex-1 items-center gap-3">
            <label htmlFor="vr-rotate-y" className="shrink-0 font-semibold text-[#94A3B8]">
              Angle
            </label>
            <input
              id="vr-rotate-y"
              type="range"
              min={-30}
              max={30}
              value={rotY}
              onChange={(e) => setRotY(Number(e.target.value))}
              className="h-1.5 w-full max-w-[180px] accent-[#7C3AED] cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
              aria-label="Zoom Out"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#7C3AED]/45 bg-[#1E1C35] text-white hover:border-[#22D3EE] cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
              aria-label="Zoom In"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#7C3AED]/45 bg-[#1E1C35] text-white hover:border-[#22D3EE] cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={resetView}
              aria-label="Reset 3D View"
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#7C3AED]/45 bg-[#1E1C35] px-2.5 text-[11px] font-semibold text-[#CBD5E1] hover:border-[#F43F5E] hover:text-white cursor-pointer"
            >
              <RefreshCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
