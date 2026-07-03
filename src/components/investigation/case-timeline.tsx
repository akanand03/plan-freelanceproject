"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, TriangleAlert } from "lucide-react";

import { INVESTIGATION_STEPS } from "@/lib/investigation-data";
import { cn } from "@/lib/utils";

interface CaseTimelineProps {
  elapsedMs: number;
}

export function CaseTimeline({ elapsedMs }: CaseTimelineProps) {
  const visibleSteps = INVESTIGATION_STEPS.filter(
    (step) => elapsedMs >= step.startMs && step.kind !== "reveal"
  );

  return (
    <div className="flex flex-col">
      <AnimatePresence initial={false}>
        {visibleSteps.map((step, index) => {
          const isComplete = elapsedMs >= step.startMs + step.durationMs;
          const isActive = !isComplete;
          const isWarning = step.severity === "warning";
          const Icon = step.icon;
          const isLast = index === visibleSteps.length - 1;

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative flex gap-3 pb-6 last:pb-0"
            >
              {!isLast && (
                <span className="absolute left-3.5 top-8 h-[calc(100%-1rem)] w-px bg-white/10" />
              )}

              <div
                className={cn(
                  "relative flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-500",
                  isActive && !isWarning && "border-cyan-400/50 bg-cyan-400/10 text-cyan-300",
                  isActive && isWarning && "border-amber-400/50 bg-amber-400/10 text-amber-300",
                  isComplete && !isWarning && "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
                  isComplete && isWarning && "border-amber-400/40 bg-amber-400/10 text-amber-300"
                )}
              >
                {isActive ? (
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Icon className="size-3.5" />
                  </motion.span>
                ) : isWarning ? (
                  <TriangleAlert className="size-3.5" strokeWidth={2.5} />
                ) : (
                  <Check className="size-3.5" strokeWidth={2.5} />
                )}
              </div>

              <div className="flex flex-col gap-0.5 pt-0.5">
                <span
                  className={cn(
                    "text-sm font-medium transition-colors duration-500",
                    isActive ? "text-white" : "text-white/70"
                  )}
                >
                  {step.label}
                  {isActive && (
                    <span className="ml-1 inline-flex gap-0.5 align-middle">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="inline-block size-1 rounded-full bg-current"
                          animate={{ opacity: [0.2, 1, 0.2] }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut",
                          }}
                        />
                      ))}
                    </span>
                  )}
                </span>
                <AnimatePresence>
                  {isComplete && step.resultLabel && (
                    <motion.span
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={cn(
                        "text-xs",
                        isWarning ? "text-amber-300/80" : "text-white/40"
                      )}
                    >
                      {step.resultLabel}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
