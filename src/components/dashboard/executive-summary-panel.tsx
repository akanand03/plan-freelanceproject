"use client";

import { FileText } from "lucide-react";

import { Panel } from "@/components/dashboard/panel";
import { EXECUTIVE_SUMMARY } from "@/lib/dashboard-data";

export function ExecutiveSummaryPanel({ index }: { index?: number }) {
  return (
    <Panel
      title="Executive Summary"
      icon={FileText}
      index={index}
      className="sm:col-span-2 lg:col-span-7"
    >
      <p className="text-sm leading-relaxed text-white/70">{EXECUTIVE_SUMMARY.paragraph}</p>

      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 sm:grid-cols-4">
        {EXECUTIVE_SUMMARY.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-0.5">
            <span className="text-[0.65rem] uppercase tracking-wide text-white/35">
              {fact.label}
            </span>
            <span className="font-mono text-sm font-medium text-white">{fact.value}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}
