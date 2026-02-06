"use client";

import { type ReactNode } from "react";
import { ACCENT, GLASS_BG, GLASS_BORDER, GLASS_SHADOW } from "@/lib/constants";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  accent?: boolean;
}

export function GlassCard({ children, className = "", accent = false }: GlassCardProps) {
  return (
    <div
      className={`rounded-xl border backdrop-blur-xl ${className}`}
      style={{
        background: GLASS_BG,
        borderColor: accent ? `rgba(45, 212, 191, 0.22)` : GLASS_BORDER,
        boxShadow: accent ? `inset 0 0 20px rgba(45, 212, 191, 0.02), ${GLASS_SHADOW}` : GLASS_SHADOW,
      }}
    >
      {children}
    </div>
  );
}
