import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C3AED]/60 bg-[#1E1C35]/90 shadow-[0_0_24px_rgba(124,58,237,0.45)]">
        <svg
          width="24"
          height="24"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M16 2L28 7V15.5C28 22.8 22.8 28.4 16 30C9.2 28.4 4 22.8 4 15.5V7L16 2Z"
            stroke="#A78BFA"
            strokeWidth="2.1"
            strokeLinejoin="miter"
          />
          <path
            d="M16 6.5L23.5 9.8V15.6C23.5 20.4 20.3 24.3 16 25.6V6.5Z"
            fill="#F43F5E"
          />
          <path
            d="M10.5 11.5L13.5 21L16 14.5L18.5 21L21.5 11.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-base tracking-[0.08em] text-white uppercase sm:text-lg">
            Interactive <span className="text-[#F43F5E]">Warriors</span>
          </span>
          <span className="mt-1 text-[10px] font-semibold tracking-[0.24em] text-[#22D3EE] uppercase">
            Metaverse &bull; VR/AR Studio
          </span>
        </div>
      )}
    </div>
  );
}
