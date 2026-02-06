"use client";

import { ReferralLink } from "@/components/partners/ReferralLink";
import { LevelsList } from "@/components/partners/LevelsList";
import { ReferralTree } from "@/components/partners/ReferralTree";

export default function PartnersPage() {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-[#0f172a]">
      <div className="pointer-events-none fixed inset-0">
        <div
          className="absolute left-0 top-1/3 h-[250px] w-[350px] -translate-y-1/2 rounded-full opacity-10 blur-[80px]"
          style={{ background: "radial-gradient(circle, #2dd4bf 0%, transparent 70%)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 136, 0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 136, 0.8) 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      <main className="relative z-10 mx-auto max-w-md px-4 pb-24 pt-[max(1.5rem,env(safe-area-inset-top))]">
        <header className="mb-6">
          <h1 className="text-center text-sm font-medium uppercase tracking-[0.25em] text-[#2dd4bf]/80">
            Партнёрская программа
          </h1>
        </header>

        <div className="space-y-6">
          <ReferralLink />
          <LevelsList />
          <ReferralTree />
        </div>
      </main>
    </div>
  );
}
