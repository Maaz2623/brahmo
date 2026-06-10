"use client";

import type { NormalizationResult } from "@/lib/types";

interface SectionAlertsProps {
  normalizations: NormalizationResult[];
}

export function SectionAlerts({ normalizations }: SectionAlertsProps) {
  const allReplacements = normalizations.flatMap((n) => n.replacements);
  const unique = [
    ...new Map(allReplacements.map((r) => [r.from, r])).values(),
  ];

  if (!unique.length) return null;

  return (
    <div className="rounded-xl border border-amber-800/50 bg-amber-950/20 p-4">
      <h3 className="mb-2 text-sm font-semibold text-amber-400">
        ⚠️ Section Normalizer Applied
      </h3>
      <ul className="space-y-1 text-xs text-amber-200/80">
        {unique.map((r, i) => (
          <li key={i}>
            <span className="line-through opacity-60">{r.from}</span>
            {" → "}
            <span className="font-medium text-emerald-400">{r.to}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
