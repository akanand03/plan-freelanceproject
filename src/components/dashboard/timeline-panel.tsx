"use client";

import { motion } from "framer-motion";
import { CalendarRange } from "lucide-react";

import { Panel } from "@/components/dashboard/panel";
import { TIMELINE_PHASES, TIMELINE_TOTAL_MONTHS } from "@/lib/dashboard-data";

export function TimelinePanel({ index }: { index?: number }) {
  return (
    <Panel
      title="Timeline"
      icon={CalendarRange}
      index={index}
      className="sm:col-span-2 lg:col-span-7"
      action={
        <span className="font-mono text-xs text-white/40">{TIMELINE_TOTAL_MONTHS} months</span>
      }
    >
      <div className="flex flex-col gap-2.5">
        {TIMELINE_PHASES.map((phase, i) => {
          const left = (phase.startMonth / TIMELINE_TOTAL_MONTHS) * 100;
          const width = ((phase.endMonth - phase.startMonth) / TIMELINE_TOTAL_MONTHS) * 100;

          return (
            <div key={phase.label} className="flex items-center gap-3">
              <span className="w-24 shrink-0 text-xs text-white/50 sm:w-28">{phase.label}</span>
              <div className="relative h-2 flex-1 rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${width}%` }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
                  className="absolute inset-y-0 rounded-full bg-gradient-to-r from-blue-400/50 to-blue-300"
                  style={{ left: `${left}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-2 flex justify-between pl-24 text-[0.6rem] text-white/30 sm:pl-28">
        <span>Month 0</span>
        <span>Month {TIMELINE_TOTAL_MONTHS}</span>
      </div>
    </Panel>
  );
}
