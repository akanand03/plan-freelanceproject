"use client";

import { History } from "lucide-react";

import { Panel } from "@/components/dashboard/panel";
import { HISTORICAL_PROJECTS } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

export function HistoricalProjectsPanel({ index }: { index?: number }) {
  return (
    <Panel
      title="Historical Similar Projects"
      icon={History}
      index={index}
      className="sm:col-span-2 lg:col-span-5"
    >
      <ul className="flex flex-col divide-y divide-white/10">
        {HISTORICAL_PROJECTS.map((project) => (
          <li key={project.name} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm text-white/80">{project.name}</span>
              <span className="text-xs text-white/40">
                {project.location} · {project.size}
              </span>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-0.5">
              <span
                className={cn(
                  "text-xs font-medium",
                  project.outcome === "won" ? "text-emerald-300" : "text-white/40"
                )}
              >
                {project.outcome === "won" ? "Won" : "Lost"}
                {project.margin !== null && (
                  <span className="ml-1 font-mono text-white/50">· {project.margin}%</span>
                )}
              </span>
              <span className="font-mono text-[0.65rem] text-white/30">
                {project.similarity}% match
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
