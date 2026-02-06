"use client";

import Link from "next/link";
import { ArrowDownToLine, ArrowUpFromLine, LineChart } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { ACCENT } from "@/lib/constants";

const actions = [
  { href: "#deposit", label: "Пополнить", icon: ArrowDownToLine },
  { href: "#withdraw", label: "Вывести", icon: ArrowUpFromLine },
  { href: "/invest", label: "Инвестировать", icon: LineChart },
] as const;

export function QuickActions() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {actions.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href}>
          <GlassCard className="group flex flex-col items-center gap-2 px-4 py-4 transition-all hover:border-[#2dd4bf]/40 active:scale-[0.98]">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl transition-colors group-hover:bg-[#2dd4bf]/15"
              style={{
                background: "rgba(0, 255, 136, 0.08)",
                border: "1px solid rgba(0, 255, 136, 0.2)",
              }}
            >
              <Icon className="h-5 w-5" style={{ color: ACCENT }} strokeWidth={2} />
            </div>
            <span
              className="text-center text-[11px] font-medium uppercase tracking-wider"
              style={{ color: ACCENT }}
            >
              {label}
            </span>
          </GlassCard>
        </Link>
      ))}
    </div>
  );
}
