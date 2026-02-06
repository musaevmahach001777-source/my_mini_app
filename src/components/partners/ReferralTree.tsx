"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { MOCK_REFERRAL_TREE } from "@/lib/mock-data";
import type { ReferralUser } from "@/lib/types";
import { User } from "lucide-react";
import { ACCENT } from "@/lib/constants";

function UserNode({ user, depth = 0 }: { user: ReferralUser; depth?: number }) {
  const hasChildren = user.children && user.children.length > 0;

  return (
    <div className={depth > 0 ? "ml-6 mt-2 border-l-2 border-white/10 pl-4" : ""}>
      <div
        className="flex items-center gap-3 rounded-lg px-3 py-2"
        style={{
          background: "rgba(45, 212, 191, 0.05)",
          border: "1px solid rgba(45, 212, 191, 0.12)",
        }}
      >
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
          style={{
            background: "rgba(45, 212, 191, 0.12)",
            border: "1px solid rgba(45, 212, 191, 0.22)",
          }}
        >
          <User className="h-4 w-4 text-[#2dd4bf]" strokeWidth={2} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-zinc-200">{user.name}</p>
          <p className="text-xs text-zinc-500">
            Ур. {user.level} · {user.totalDeposits.toLocaleString("ru-RU")} ₽
          </p>
        </div>
        <span className="text-[10px] text-zinc-500">{user.joinedAt}</span>
      </div>
      {hasChildren &&
        user.children!.map((child) => (
          <UserNode key={child.id} user={child} depth={depth + 1} />
        ))}
    </div>
  );
}

export function ReferralTree() {
  return (
    <GlassCard>
      <div className="px-4 pt-4">
        <h3 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
          Дерево приглашённых
        </h3>
      </div>
      <div className="space-y-2 p-4">
        {MOCK_REFERRAL_TREE.length === 0 ? (
          <p className="py-8 text-center text-sm text-zinc-500">
            Пока никого не пригласили
          </p>
        ) : (
          MOCK_REFERRAL_TREE.map((user) => <UserNode key={user.id} user={user} />)
        )}
      </div>
    </GlassCard>
  );
}
