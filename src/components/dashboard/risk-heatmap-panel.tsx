"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

import { Panel } from "@/components/dashboard/panel";
import { RISKS } from "@/lib/dashboard-data";

const IMPACT_LEVELS = [4, 3, 2, 1] as const;
const LIKELIHOOD_LEVELS = [1, 2, 3, 4] as const;

function heatColor(score: number, alpha: number): string {
  const t = (score - 1) / 15;
  const hue = 145 - t * 145;
  return `hsl(${hue} 75% 50% / ${alpha})`;
}

export function RiskHeatmapPanel({ index }: { index?: number }) {
  return (
    <Panel
      title="Risk Heatmap"
      icon={Flame}
      index={index}
      className="sm:col-span-2 lg:col-span-6"
      action={<span className="font-mono text-xs text-white/40">{RISKS.length} tracked</span>}
    >
      <div className="flex gap-3">
        <div className="flex flex-col justify-between py-1 text-[0.6rem] text-white/30">
          <span>High</span>
          <span className="[writing-mode:vertical-lr]">Impact</span>
          <span>Low</span>
        </div>

        <div className="flex-1">
          <div className="grid grid-cols-4 gap-1">
            {IMPACT_LEVELS.map((impact) =>
              LIKELIHOOD_LEVELS.map((likelihood) => {
                const score = impact * likelihood;
                const cellRisks = RISKS.filter(
                  (r) => r.impact === impact && r.likelihood === likelihood
                );
                return (
                  <motion.div
                    key={`${impact}-${likelihood}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: (4 - impact) * 0.05 + likelihood * 0.03 }}
                    className="flex aspect-square items-center justify-center gap-0.5 rounded-md"
                    style={{ backgroundColor: heatColor(score, 0.28) }}
                  >
                    {cellRisks.map((risk) => (
                      <span
                        key={risk.label}
                        title={risk.label}
                        className="size-2 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)]"
                      />
                    ))}
                  </motion.div>
                );
              })
            )}
          </div>
          <div className="mt-1.5 flex justify-between text-[0.6rem] text-white/30">
            <span>Low</span>
            <span>Likelihood</span>
            <span>High</span>
          </div>
        </div>
      </div>

      <ul className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
        {RISKS.map((risk) => (
          <li key={risk.label} className="flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-white/60">
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: heatColor(risk.impact * risk.likelihood, 0.9) }}
              />
              {risk.label}
            </div>
            <span className="shrink-0 font-mono text-white/30">{risk.category}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
