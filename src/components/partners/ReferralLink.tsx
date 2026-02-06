"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { ACCENT } from "@/lib/constants";

const REFERRAL_LINK = "https://t.me/your_bot/app?startapp=ref_abc123";

export function ReferralLink() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(REFERRAL_LINK);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <GlassCard accent>
      <div className="px-4 py-4">
        <h3 className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-500">
          Ваша реферальная ссылка
        </h3>
        <div className="flex items-center gap-2">
          <code
            className="flex-1 truncate rounded-lg bg-black/30 px-3 py-2.5 font-mono text-xs text-[#2dd4bf]"
            style={{ border: "1px solid rgba(45, 212, 191, 0.2)" }}
          >
            {REFERRAL_LINK}
          </code>
          <button
            onClick={handleCopy}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-[#2dd4bf]/10"
            style={{
              background: "rgba(45, 212, 191, 0.1)",
              border: "1px solid rgba(45, 212, 191, 0.22)",
            }}
          >
            {copied ? (
              <Check className="h-5 w-5 text-[#2dd4bf]" strokeWidth={2} />
            ) : (
              <Copy className="h-5 w-5 text-[#2dd4bf]" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>
    </GlassCard>
  );
}
