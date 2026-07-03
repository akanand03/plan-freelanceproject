"use client";

import { FileQuestion } from "lucide-react";

import { Panel } from "@/components/dashboard/panel";
import { MISSING_INFORMATION, type Severity } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

const SEVERITY_CLASSES: Record<Severity, string> = {
  critical: "bg-rose-400/10 text-rose-300 border-rose-400/30",
  important: "bg-amber-400/10 text-amber-300 border-amber-400/30",
  minor: "bg-white/5 text-white/50 border-white/15",
};

export function MissingInformationPanel({ index }: { index?: number }) {
  return (
    <Panel
      title="Missing Information"
      icon={FileQuestion}
      index={index}
      className="sm:col-span-2 lg:col-span-5"
      action={
        <span className="font-mono text-xs text-white/40">{MISSING_INFORMATION.length} open</span>
      }
    >
      <ul className="flex flex-col gap-3">
        {MISSING_INFORMATION.map((entry) => (
          <li key={entry.item} className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm text-white/80">{entry.item}</span>
              <span className="text-xs text-white/40">{entry.note}</span>
            </div>
            <span
              className={cn(
                "shrink-0 rounded-full border px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide",
                SEVERITY_CLASSES[entry.severity]
              )}
            >
              {entry.severity}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
