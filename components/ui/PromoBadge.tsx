"use client";

import { useEffect, useState } from "react";

// Shown only until the end of the promotion (local time of the visitor).
const PROMO_ENDS = new Date("2027-01-01T00:00:00");

export default function PromoBadge({ text }: { text: string }) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(Date.now() < PROMO_ENDS.getTime());
  }, []);

  if (!active) return null;

  return (
    <span className="inline-flex items-center gap-2 bg-black/60 border border-white/30 px-3 py-1 text-sm md:text-base text-white">
      <span className="bg-[#ae7b46] px-2 py-0.5 text-xs font-semibold uppercase tracking-wide">
        Sale
      </span>
      <span className="font-semibold">{text}</span>
    </span>
  );
}
