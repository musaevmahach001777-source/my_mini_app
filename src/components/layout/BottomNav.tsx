"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, PiggyBank, Handshake } from "lucide-react";
import { ACCENT } from "@/lib/constants";

const navItems = [
  { href: "/", label: "Главная", icon: LayoutDashboard },
  { href: "/invest", label: "Планы", icon: PiggyBank },
  { href: "/partners", label: "Партнёрам", icon: Handshake },
] as const;

const INACTIVE = "#94a3b8";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t px-3 pb-[env(safe-area-inset-bottom)] pt-3"
      style={{
        background: "rgba(15, 23, 42, 0.97)",
        backdropFilter: "blur(16px)",
        borderColor: "rgba(148, 163, 184, 0.12)",
      }}
    >
      <div className="mx-auto flex max-w-md justify-around gap-1 rounded-2xl py-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-1 flex-col items-center gap-1.5 rounded-xl py-2 transition-all duration-200"
              style={{
                background: isActive ? "rgba(45, 212, 191, 0.12)" : "transparent",
              }}
            >
              <Icon
                className="h-5 w-5"
                style={{ color: isActive ? ACCENT : INACTIVE }}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
              <span
                className="text-[11px] font-medium"
                style={{ color: isActive ? ACCENT : INACTIVE }}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
