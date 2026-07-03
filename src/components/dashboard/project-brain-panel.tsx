"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Check } from "lucide-react";

import { Panel } from "@/components/dashboard/panel";
import { COORDINATOR, SPECIALISTS } from "@/lib/agent-simulation";
import { THEME_CLASSES, THEME_HEX } from "@/lib/agent-theme";
import { PROJECT_BRAIN } from "@/lib/dashboard-data";
import { angleForIndex, polarToPercent } from "@/lib/geometry";
import { cn } from "@/lib/utils";

const NODE_RADIUS = 34;
const CORE_POINT = { x: 50, y: 50 };

const STATS = [
  { label: "Documents", value: PROJECT_BRAIN.documents },
  { label: "Pages analyzed", value: PROJECT_BRAIN.pages },
  { label: "Elements indexed", value: PROJECT_BRAIN.elements },
  { label: "Linked entities", value: PROJECT_BRAIN.entities },
];

export function ProjectBrainPanel({ index }: { index?: number }) {
  return (
    <Panel
      title="Project Brain"
      icon={BrainCircuit}
      index={index}
      className="sm:col-span-2 lg:col-span-6"
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative aspect-square w-40 shrink-0">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
            {SPECIALISTS.map((agent, i) => {
              const point = polarToPercent(NODE_RADIUS, angleForIndex(i, SPECIALISTS.length));
              return (
                <line
                  key={agent.id}
                  x1={CORE_POINT.x}
                  y1={CORE_POINT.y}
                  x2={point.x}
                  y2={point.y}
                  stroke={THEME_HEX[agent.theme]}
                  strokeWidth={0.4}
                  opacity={0.3}
                />
              );
            })}
          </svg>

          <div
            className={cn(
              "absolute flex size-9 items-center justify-center rounded-full border",
              THEME_CLASSES.core.border,
              THEME_CLASSES.core.bg
            )}
            style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
          >
            <BrainCircuit className={cn("size-4", THEME_CLASSES.core.text)} />
          </div>

          {SPECIALISTS.map((agent, i) => {
            const point = polarToPercent(NODE_RADIUS, angleForIndex(i, SPECIALISTS.length));
            const theme = THEME_CLASSES[agent.theme];
            return (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.06 }}
                className={cn(
                  "absolute flex size-6 items-center justify-center rounded-full border",
                  theme.border,
                  theme.bg
                )}
                style={{ left: `${point.x}%`, top: `${point.y}%`, transform: "translate(-50%, -50%)" }}
              >
                <Check className={cn("size-3", theme.text)} strokeWidth={2.5} />
              </motion.div>
            );
          })}
        </div>

        <div className="grid flex-1 grid-cols-2 gap-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-0.5">
              <span className="font-mono text-xl font-semibold tabular-nums text-white">
                {stat.value}
              </span>
              <span className="text-[0.65rem] uppercase tracking-wide text-white/35">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/40">
        {COORDINATOR.name} coordinated {SPECIALISTS.length} specialist agents to build this
        knowledge base from the original upload.
      </p>
    </Panel>
  );
}
