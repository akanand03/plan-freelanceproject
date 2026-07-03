"use client";

import { motion } from "framer-motion";
import { Target } from "lucide-react";

import { Panel } from "@/components/dashboard/panel";
import { WIN_PROBABILITY } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

const RADIUS = 32;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const TONE_CLASSES = {
  positive: "text-emerald-300",
  neutral: "text-white/50",
  caution: "text-amber-300",
} as const;

export function WinProbabilityPanel({ index }: { index?: number }) {
  const fraction = WIN_PROBABILITY.percent / 100;
  const delta = WIN_PROBABILITY.percent - WIN_PROBABILITY.sectorAverage;

  return (
    <Panel title="Win Probability" icon={Target} index={index} className="sm:col-span-1 lg:col-span-4">
      <div className="flex items-center gap-5">
        <div className="relative flex size-24 shrink-0 items-center justify-center">
          <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="40" cy="40" r={RADIUS} fill="none" strokeWidth="5" className="stroke-white/10" />
            <motion.circle
              cx="40"
              cy="40"
              r={RADIUS}
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              initial={{ strokeDashoffset: CIRCUMFERENCE }}
              animate={{ strokeDashoffset: CIRCUMFERENCE * (1 - fraction) }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="stroke-cyan-300"
            />
          </svg>
          <span className="font-mono text-2xl font-semibold tabular-nums text-white">
            {WIN_PROBABILITY.percent}%
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs text-white/40">Sector average</span>
          <span className="font-mono text-sm text-white/70">{WIN_PROBABILITY.sectorAverage}%</span>
          <span className="mt-1 font-mono text-xs font-medium text-emerald-300">
            +{delta}pts vs. average
          </span>
        </div>
      </div>

      <ul className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4">
        {WIN_PROBABILITY.factors.map((factor) => (
          <li key={factor.label} className="flex items-center justify-between text-xs">
            <span className="text-white/50">{factor.label}</span>
            <span className={cn("font-medium", TONE_CLASSES[factor.tone])}>{factor.value}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
