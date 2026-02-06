"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { MOCK_REFERRAL_LEVELS } from "@/lib/mock-data";
import type { ReferralLevel } from "@/lib/types";
import { Lock, Unlock } from "lucide-react";
import { ACCENT } from "@/lib/constants";

function LevelRow({ level }: { level: ReferralLevel }) {
  return (
    <div
      className={`flex items-center justify-between border-b border-white/5 px-4 py-3 last:border-0 ${
        level.unlocked ? "opacity-100" : "opacity-60"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-lg"
          style={{
            background: level.unlocked ? "rgba(45, 212, 191, 0.12)" : "rgba(255,255,255,0.05)",
            border: level.unlocked ? "1px solid rgba(45, 212, 191, 0.22)" : "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {level.unlocked ? (
            <Unlock className="h-4 w-4 text-[#2dd4bf]" strokeWidth={2} />
          ) : (
            <Lock className="h-4 w-4 text-zinc-500" strokeWidth={2} />
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-200">{level.name}</p>
          <p className="text-xs text-zinc-500">
            {level.requiredReferrals > 0
              ? `от ${level.requiredReferrals} рефералов`
              : "Стартовый уровень"}
          </p>
        </div>
      </div>
      <span
        className="font-mono text-sm font-bold"
        style={{ color: level.unlocked ? ACCENT : "#71717a" }}
      >
        {level.rewardPercent}%
      </span>
    </div>
  );
}

export function LevelsList() {
  return (
    <GlassCard>
      <div className="px-4 pt-4">
        <h3 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
          Уровни партнёрской программы
        </h3>
      </div>
      <div>
        {MOCK_REFERRAL_LEVELS.map((level) => (
          <LevelRow key={level.level} level={level} />
        ))}
      </div>
    </GlassCard>
  );
}
