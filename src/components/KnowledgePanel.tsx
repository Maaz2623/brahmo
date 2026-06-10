"use client";

import type { InjectionResult } from "@/lib/types";

interface KnowledgePanelProps {
  injection: InjectionResult | null;
}

const NODE_TYPE_COLORS: Record<string, string> = {
  CONSTRAINT: "bg-blue-900/40 text-blue-300 border-blue-700",
  ANTI_PATTERN: "bg-red-900/40 text-red-300 border-red-700",
  DECISION: "bg-purple-900/40 text-purple-300 border-purple-700",
  CLIENT_FACT: "bg-emerald-900/40 text-emerald-300 border-emerald-700",
};

export function KnowledgePanel({ injection }: KnowledgePanelProps) {
  if (!injection) return null;

  const pct = Math.round((injection.token_used / injection.token_budget) * 100);

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
          <span>📋</span> Knowledge Nodes Injected (Level 3)
        </h3>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
          Token budget: {injection.token_used.toLocaleString()} /{" "}
          {injection.token_budget.toLocaleString()} ({pct}% used)
        </span>
      </div>

      <div className="space-y-2">
        {injection.injected_nodes.map((item) => (
          <div
            key={item.node.node_id}
            className={`flex items-start gap-3 rounded-lg border p-3 ${NODE_TYPE_COLORS[item.node.node_type] ?? "border-slate-600"}`}
          >
            <span className="shrink-0 font-mono text-xs font-bold">
              {item.node.node_id}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{item.node.title}</p>
              <p className="mt-0.5 text-xs opacity-80 line-clamp-2">
                {item.node.content}
              </p>
              <p className="mt-1 text-xs opacity-60">
                Score: {item.relevance_score.toFixed(1)} · {item.injection_reason}
              </p>
            </div>
            <span className="shrink-0 text-emerald-400">✅</span>
          </div>
        ))}
      </div>

      {injection.truncated.length > 0 && (
        <div className="mt-3 rounded-lg border border-amber-800/50 bg-amber-950/20 p-3">
          <p className="text-xs font-medium text-amber-400">
            Truncated (token budget): {injection.truncated.join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}
