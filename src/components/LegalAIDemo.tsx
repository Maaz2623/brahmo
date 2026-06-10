"use client";

import { useCallback, useEffect, useState } from "react";
import type { GenerateResponse, LegalMatter } from "@/lib/types";
import { MatterSelector } from "./MatterSelector";
import { ThreeLevelComparison } from "./ThreeLevelComparison";
import { KnowledgePanel } from "./KnowledgePanel";
import { IKResearchPanel } from "./IKResearchPanel";
import { SectionAlerts } from "./SectionAlerts";

export function LegalAIDemo() {
  const [matters, setMatters] = useState<LegalMatter[]>([]);
  const [selectedMatter, setSelectedMatter] = useState<LegalMatter | null>(
    null,
  );
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/matters")
      .then((r) => r.json())
      .then(setMatters)
      .catch(console.error);
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query,
          matterId: selectedMatter?.matter_id,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? "Generation failed");
      }

      const data: GenerateResponse = await res.json();
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [query, selectedMatter]);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="rounded-xl border border-slate-700 bg-gradient-to-r from-slate-900 to-slate-800 p-6">
        <h1 className="text-2xl font-bold text-white">
          BRAHMO Legal AI — Template + Knowledge Engine
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Three quality levels: Generic AI → Template Only → Template + Firm
          Knowledge
        </p>
      </header>

      <div className="grid gap-4 rounded-xl border border-slate-700 bg-slate-900/60 p-5 lg:grid-cols-[280px_1fr]">
        <MatterSelector
          matters={matters}
          selectedId={selectedMatter?.matter_id ?? null}
          onSelect={(matter) => {
          setSelectedMatter(matter);
          if (matter) setQuery(matter.default_query);
          else setQuery("");
        }}
        />

        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-300">Query</label>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            rows={3}
            placeholder="Draft anticipatory bail for client accused Section 318 BNS..."
            className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          />

          <button
            onClick={handleGenerate}
            disabled={loading || !query.trim()}
            className="rounded-lg bg-amber-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Generating all 3 levels..." : "Generate All 3 Levels"}
          </button>
        </div>
      </div>

      {result && (
        <div className="rounded-xl border border-emerald-800/50 bg-emerald-950/20 p-4">
          <p className="text-sm text-emerald-300">
            Template auto-selected:{" "}
            <span className="font-mono font-bold">
              {result.template.template_id}
            </span>{" "}
            ✅
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {result.classification.reasoning} · Confidence:{" "}
            {(result.classification.confidence * 100).toFixed(0)}% · Method:{" "}
            {result.classification.method}
          </p>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-800 bg-red-950/30 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {loading && (
        <div className="flex items-center justify-center gap-3 py-16 text-slate-400">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
          Classifying query → Injecting knowledge → Searching Indian Kanoon →
          Generating 3 levels...
        </div>
      )}

      {result && !loading && (
        <>
          <ThreeLevelComparison levels={result.levels} />
          <KnowledgePanel injection={result.injection} />
          <IKResearchPanel research={result.ik_research} />
          <SectionAlerts normalizations={result.normalization} />
        </>
      )}
    </div>
  );
}
