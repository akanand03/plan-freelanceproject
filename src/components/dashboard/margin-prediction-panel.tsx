"use client";

import { motion } from "framer-motion";
import { LineChart } from "lucide-react";

import { Panel } from "@/components/dashboard/panel";
import { MARGIN_PREDICTION } from "@/lib/dashboard-data";

const SCALE_MAX = 20;

export function MarginPredictionPanel({ index }: { index?: number }) {
  const lowPercent = (MARGIN_PREDICTION.low / SCALE_MAX) * 100;
  const highPercent = (MARGIN_PREDICTION.high / SCALE_MAX) * 100;
  const expectedPercent = (MARGIN_PREDICTION.expected / SCALE_MAX) * 100;
  const targetPercent = (MARGIN_PREDICTION.target / SCALE_MAX) * 100;

  return (
    <Panel title="Margin Prediction" icon={LineChart} index={index} className="sm:col-span-1 lg:col-span-4">
      <div className="mb-1 flex items-baseline gap-2">
        <span className="font-mono text-3xl font-semibold tabular-nums text-white">
          {MARGIN_PREDICTION.expected}%
        </span>
        <span className="text-xs text-white/40">expected margin</span>
      </div>
      <p className="mb-5 font-mono text-xs text-white/40">
        Range {MARGIN_PREDICTION.low}% – {MARGIN_PREDICTION.high}%
      </p>

      <div className="relative mb-2 h-2 w-full rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${highPercent - lowPercent}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-y-0 rounded-full bg-gradient-to-r from-violet-400/60 to-violet-300"
          style={{ left: `${lowPercent}%` }}
        />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4, delay: 0.6, type: "spring", stiffness: 300 }}
          className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
          style={{ left: `${expectedPercent}%`, transform: "translate(-50%, -50%)" }}
        />
        <div
          className="absolute -top-1 h-4 w-px bg-white/30"
          style={{ left: `${targetPercent}%` }}
        />
      </div>
      <div className="flex justify-between text-[0.65rem] text-white/30">
        <span>0%</span>
        <span>Target {MARGIN_PREDICTION.target}%</span>
        <span>{SCALE_MAX}%</span>
      </div>

      <p className="mt-4 border-t border-white/10 pt-4 text-xs text-white/40">
        {MARGIN_PREDICTION.basis}
      </p>
    </Panel>
  );
}
