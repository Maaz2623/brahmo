"use client";

import type { LegalMatter } from "@/lib/types";

interface MatterSelectorProps {
  matters: LegalMatter[];
  selectedId: string | null;
  onSelect: (matter: LegalMatter | null) => void;
}

export function MatterSelector({
  matters,
  selectedId,
  onSelect,
}: MatterSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-slate-300">Matter</label>
      <select
        value={selectedId ?? ""}
        onChange={(e) => {
          const matter = matters.find((m) => m.matter_id === e.target.value);
          onSelect(matter ?? null);
        }}
        className="rounded-lg border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
      >
        <option value="">Custom query (no matter)</option>
        {matters.map((m) => (
          <option key={m.matter_id} value={m.matter_id}>
            {m.client_name} — {m.title}
          </option>
        ))}
      </select>
    </div>
  );
}
