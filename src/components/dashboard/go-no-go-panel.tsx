"use client";

import { Check, Gavel, TriangleAlert } from "lucide-react";

import { Panel } from "@/components/dashboard/panel";
import { GO_NO_GO } from "@/lib/dashboard-data";

export function GoNoGoPanel({ index }: { index?: number }) {
  return (
    <Panel title="Go / No-Go" icon={Gavel} index={index} className="sm:col-span-2 lg:col-span-4">
      <div className="mb-4 flex items-baseline justify-between">
        <span className="text-2xl font-semibold tracking-tight text-amber-300">
          {GO_NO_GO.verdict}
        </span>
        <span className="font-mono text-sm text-white/40">
          {GO_NO_GO.confidenceScore}<span className="text-white/25">/100</span>
        </span>
      </div>

      <div className="mb-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-amber-300"
          style={{ width: `${GO_NO_GO.confidenceScore}%` }}
        />
      </div>

      <ul className="flex flex-col gap-1.5">
        {GO_NO_GO.support.map((reason) => (
          <li key={reason} className="flex items-start gap-2 text-xs text-white/60">
            <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-400" />
            {reason}
          </li>
        ))}
        {GO_NO_GO.caution.map((reason) => (
          <li key={reason} className="flex items-start gap-2 text-xs text-white/60">
            <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-amber-400" />
            {reason}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
