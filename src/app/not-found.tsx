import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-metaverse-glow flex min-h-[70vh] flex-col items-center justify-center bg-[#0F0F23] px-4 py-20 text-center">
      <span className="bg-gradient-to-r from-[#A78BFA] via-[#F43F5E] to-[#22D3EE] bg-clip-text font-display text-7xl text-transparent sm:text-8xl">
        404
      </span>
      <h1 className="mt-4 font-display text-3xl text-white uppercase sm:text-4xl">
        Portal Coordinates Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#94A3B8]">
        The route you requested does not exist in our Virtual Lobby. Return to
        the main control deck to explore Products, Portfolio, or Services.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#F43F5E] px-6 font-display text-xs tracking-[0.14em] text-white uppercase hover:brightness-110"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Virtual Lobby</span>
      </Link>
    </div>
  );
}
