"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { useBalanceContext } from "@/context/BalanceContext";
import { MOCK_INVESTMENT_PLANS } from "@/lib/mock-data";
import type { InvestmentPlan } from "@/lib/types";
import { ACCENT } from "@/lib/constants";

function PlanCard({ plan }: { plan: InvestmentPlan }) {
  const { available, addInWork, addAvailable } = useBalanceContext();
  const [amount, setAmount] = useState(plan.minAmount.toString());
  const [showForm, setShowForm] = useState(false);

  const handleInvest = () => {
    const numAmount = Number(amount) || 0;
    if (numAmount < plan.minAmount || numAmount > plan.maxAmount || numAmount > available) {
      return;
    }
    addAvailable(-numAmount);
    addInWork(numAmount);
    setShowForm(false);
    setAmount(plan.minAmount.toString());
  };

  const numAmount = Number(amount) || 0;
  const isValid =
    numAmount >= plan.minAmount && numAmount <= plan.maxAmount && numAmount <= available;

  return (
    <GlassCard accent={plan.progress > 0} className="overflow-hidden">
      <div className="px-4 pt-4">
        <div className="flex items-center justify-between">
          <h3
            className="text-lg font-bold uppercase tracking-wider"
            style={{ color: plan.color }}
          >
            {plan.name}
          </h3>
          <span
            className="text-sm font-mono font-semibold"
            style={{ color: plan.color }}
          >
            {plan.dailyPercent}% / день
          </span>
        </div>
        <p className="mt-1 text-xs text-zinc-500">
          {plan.minAmount.toLocaleString("ru-RU")} – {plan.maxAmount.toLocaleString("ru-RU")} ₽
          {" · "}
          {plan.durationDays} дней
        </p>
      </div>
      <div className="px-4 pb-4 pt-3">
        <div className="mb-2 flex justify-between text-[10px] text-zinc-500">
          <span>Прогресс</span>
          <span className="font-mono">{plan.progress}%</span>
        </div>
        <div
          className="mb-4 h-2 overflow-hidden rounded-full"
          style={{
            background: "rgba(45, 212, 191, 0.1)",
            border: "1px solid rgba(45, 212, 191, 0.15)",
          }}
        >
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${plan.progress}%`,
              background: `linear-gradient(90deg, ${plan.color}80, ${plan.color})`,
              boxShadow: `0 0 10px ${plan.color}60`,
            }}
          />
        </div>
        {showForm ? (
          <div className="space-y-2">
            <input
              type="text"
              inputMode="numeric"
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
              placeholder={`от ${plan.minAmount.toLocaleString("ru-RU")}`}
              className="w-full rounded-lg border bg-black/20 px-3 py-2 font-mono text-sm tabular-nums outline-none transition-colors focus:border-[#2dd4bf]/50"
              style={{ borderColor: "rgba(45, 212, 191, 0.2)", color: ACCENT }}
            />
            <div className="flex gap-2">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 rounded-lg border border-zinc-600 py-2 text-sm text-zinc-400 transition-colors hover:bg-white/5"
              >
                Отмена
              </button>
              <button
                onClick={handleInvest}
                disabled={!isValid}
                className="flex-1 rounded-lg py-2 text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background: isValid ? `rgba(45, 212, 191, 0.2)` : "rgba(255,255,255,0.05)",
                  color: isValid ? ACCENT : "#71717a",
                  border: `1px solid ${isValid ? "rgba(45, 212, 191, 0.4)" : "rgba(255,255,255,0.1)"}`,
                }}
              >
                Подтвердить
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="w-full rounded-lg py-2.5 text-sm font-medium transition-all active:scale-[0.98]"
            style={{
              background: "rgba(45, 212, 191, 0.15)",
              color: ACCENT,
              border: "1px solid rgba(45, 212, 191, 0.3)",
            }}
          >
            Инвестировать
          </button>
        )}
      </div>
    </GlassCard>
  );
}

export function InvestmentPlans() {
  return (
    <div className="space-y-4">
      <div className="px-1">
        <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
          Тарифные планы
        </h2>
      </div>
      {MOCK_INVESTMENT_PLANS.map((plan) => (
        <PlanCard key={plan.id} plan={plan} />
      ))}
    </div>
  );
}
