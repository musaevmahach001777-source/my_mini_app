"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { MOCK_TRANSACTIONS } from "@/lib/mock-data";
import type { Transaction, TransactionType } from "@/lib/types";
import { ArrowDownToLine, ArrowUpFromLine, Gift, TrendingUp, Wallet } from "lucide-react";
import { ACCENT } from "@/lib/constants";

const typeConfig: Record<
  TransactionType,
  { icon: typeof ArrowDownToLine; color: string; label: string }
> = {
  deposit: { icon: ArrowDownToLine, color: ACCENT, label: "Пополнение" },
  withdrawal: { icon: ArrowUpFromLine, color: "#ef4444", label: "Вывод" },
  bonus: { icon: Gift, color: "#a855f7", label: "Бонус" },
  invest: { icon: Wallet, color: "#3b82f6", label: "Инвестиция" },
  profit: { icon: TrendingUp, color: ACCENT, label: "Доход" },
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  const today = new Date();
  const diff = today.getDate() - d.getDate();
  if (diff === 0) return `Сегодня ${d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}`;
  if (diff === 1) return `Вчера ${d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}`;
  return d.toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
}

function TransactionItem({ t }: { t: Transaction }) {
  const config = typeConfig[t.type];
  const Icon = config.icon;
  const isNegative = t.amount < 0;
  const amount = Math.abs(t.amount);

  return (
    <div className="flex items-center justify-between border-b border-white/5 px-4 py-3 last:border-0">
      <div className="flex items-center gap-3">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-lg"
          style={{ background: `${config.color}20`, border: `1px solid ${config.color}40` }}
        >
          <Icon className="h-4 w-4" style={{ color: config.color }} strokeWidth={2} />
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-200">{config.label}</p>
          <p className="text-xs text-zinc-500">{t.description}</p>
        </div>
      </div>
      <div className="text-right">
        <p
          className="text-sm font-mono font-semibold tabular-nums"
          style={{ color: isNegative ? "#ef4444" : ACCENT }}
        >
          {isNegative ? "-" : "+"}
          {amount.toLocaleString("ru-RU", { minimumFractionDigits: 2 })} ₽
        </p>
        <p className="text-[10px] text-zinc-500">{formatDate(t.date)}</p>
      </div>
    </div>
  );
}

export function TransactionHistory() {
  return (
    <GlassCard>
      <div className="px-4 pt-4">
        <h3 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
          История операций
        </h3>
      </div>
      <div className="max-h-[280px] overflow-y-auto">
        {MOCK_TRANSACTIONS.map((t) => (
          <TransactionItem key={t.id} t={t} />
        ))}
      </div>
    </GlassCard>
  );
}
