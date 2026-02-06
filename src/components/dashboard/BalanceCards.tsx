"use client";

import { useBalanceContext } from "@/context/BalanceContext";
import { AnimatedBalance } from "@/components/AnimatedBalance";
import { GlassCard } from "@/components/ui/GlassCard";
import { Wallet, Loader2, TrendingUp } from "lucide-react";
import { ACCENT } from "@/lib/constants";

const cards = [
  {
    key: "available",
    label: "Доступно",
    icon: Wallet,
    getValue: (b: { available: number }) => b.available,
  },
  {
    key: "inWork",
    label: "В работе",
    icon: Loader2,
    getValue: (b: { inWork: number }) => b.inWork,
  },
  {
    key: "earned",
    label: "Заработано",
    icon: TrendingUp,
    getValue: (b: { earned: number }) => b.earned,
  },
] as const;

export function BalanceCards() {
  const balance = useBalanceContext();

  return (
    <div className="space-y-3">
      {cards.map(({ key, label, icon: Icon, getValue }) => (
        <GlassCard key={key} accent={key === "available"}>
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg"
                style={{
                  background: `rgba(45, 212, 191, ${key === "earned" ? 0.18 : 0.1})`,
                  border: `1px solid ${ACCENT}40`,
                }}
              >
                <Icon className="h-4 w-4" style={{ color: ACCENT }} strokeWidth={2} />
              </div>
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                {label}
              </span>
            </div>
            <AnimatedBalance
              value={getValue(balance)}
              currency="₽"
              className="text-lg font-bold tabular-nums text-[#2dd4bf]"
            />
          </div>
          {key === "earned" && (
            <div
              className="h-0.5 w-full rounded-b-xl"
              style={{
                background: `linear-gradient(90deg, transparent, ${ACCENT}40, transparent)`,
                animation: "shimmer 2s ease-in-out infinite",
              }}
            />
          )}
        </GlassCard>
      ))}
    </div>
  );
}
