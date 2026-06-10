"use client";

import type { QualityScoreResult } from "@/lib/types";

interface QualityScoreProps {
  quality: QualityScoreResult;
  level: 1 | 2 | 3;
}

const LEVEL_COLORS = {
  1: "text-red-400 bg-red-950/50 border-red-800",
  2: "text-amber-400 bg-amber-950/50 border-amber-800",
  3: "text-emerald-400 bg-emerald-950/50 border-emerald-800",
};

export function QualityScore({ quality, level }: QualityScoreProps) {
  return (
    <div className={`rounded-lg border px-3 py-2 ${LEVEL_COLORS[level]}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wide opacity-80">
          Quality Score
        </span>
        <span className="text-lg font-bold">
          {quality.score}/{quality.max_score}
        </span>
      </div>
      {quality.details.length > 0 && (
        <ul className="mt-2 space-y-0.5 text-xs opacity-90">
          {quality.details.slice(0, 4).map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
