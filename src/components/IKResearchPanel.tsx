"use client";

import type { IKSearchResult } from "@/lib/types";

interface IKResearchPanelProps {
  research: IKSearchResult | null;
}

export function IKResearchPanel({ research }: IKResearchPanelProps) {
  if (!research) return null;

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
          <span>📋</span> Indian Kanoon Research
        </h3>
        <span className="text-xs text-slate-400">
          {research.found.toLocaleString()} cases found
          {research.from_cache && " (cached)"}
        </span>
      </div>

      <p className="mb-3 font-mono text-xs text-slate-500">
        Query: &quot;{research.search_query}&quot;
      </p>

      <div className="space-y-2">
        {research.docs.map((doc) => (
          <div
            key={doc.docid}
            className="rounded-lg border border-slate-700 bg-slate-800/50 p-3"
          >
            <div className="flex items-start gap-2">
              <span className="text-emerald-400">✅</span>
              <div>
                <p className="text-sm font-medium text-white">{doc.title}</p>
                {doc.citation && (
                  <p className="text-xs text-amber-400">{doc.citation}</p>
                )}
                <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                  {doc.headline}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-500">
                  docid: {doc.docid}
                  {doc.court && ` · ${doc.court}`}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
