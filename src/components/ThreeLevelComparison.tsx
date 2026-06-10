"use client";

import type { GenerationLevel } from "@/lib/types";
import { QualityScore } from "./QualityScore";

interface ThreeLevelComparisonProps {
  levels: GenerationLevel[];
}

const LEVEL_STYLES = {
  1: {
    header: "bg-red-950/60 border-red-800 text-red-300",
    badge: "Generic AI",
  },
  2: {
    header: "bg-amber-950/60 border-amber-800 text-amber-300",
    badge: "Template Only",
  },
  3: {
    header: "bg-emerald-950/60 border-emerald-800 text-emerald-300",
    badge: "Template + Firm Knowledge",
  },
};

export function ThreeLevelComparison({ levels }: ThreeLevelComparisonProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {levels.map((level) => {
        const style = LEVEL_STYLES[level.level];
        return (
          <div
            key={level.level}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-700 bg-slate-900/60"
          >
            <div
              className={`border-b px-4 py-3 ${style.header}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">
                  Level {level.level}
                </span>
                <span className="rounded-full bg-black/20 px-2 py-0.5 text-xs">
                  {style.badge}
                </span>
              </div>
            </div>

            <div className="p-4">
              <QualityScore quality={level.quality} level={level.level} />
            </div>

            <div className="flex-1 overflow-auto border-t border-slate-700/50 p-4">
              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-300">
                {level.output}
              </pre>
            </div>
          </div>
        );
      })}
    </div>
  );
}
