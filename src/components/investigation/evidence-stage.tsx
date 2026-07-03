"use client";

import { AnimatePresence, motion } from "framer-motion";

import { INVESTIGATION_STEPS, MARGIN_SHIFT, WIN_PROBABILITY_SHIFT } from "@/lib/investigation-data";
import { DocumentConflictVisual } from "@/components/investigation/document-conflict-visual";
import {
  ComparingVisual,
  ConflictAlertVisual,
  DrawingsVisual,
  ImpactVisual,
  MetricShiftVisual,
  ReadingVisual,
  RfiVisual,
  SummaryVisual,
} from "@/components/investigation/evidence-visuals";

function findActiveStep(elapsedMs: number) {
  return INVESTIGATION_STEPS.find(
    (step) => elapsedMs >= step.startMs && elapsedMs < step.startMs + step.durationMs
  );
}

function renderVisual(kind: string) {
  switch (kind) {
    case "reading":
      return <ReadingVisual />;
    case "drawings":
      return <DrawingsVisual />;
    case "comparing":
      return <ComparingVisual />;
    case "conflict-alert":
      return <ConflictAlertVisual />;
    case "evidence":
      return <DocumentConflictVisual />;
    case "impact":
      return <ImpactVisual />;
    case "rfi":
      return <RfiVisual />;
    case "margin":
      return (
        <MetricShiftVisual
          before={MARGIN_SHIFT.before}
          after={MARGIN_SHIFT.after}
          label={MARGIN_SHIFT.label}
        />
      );
    case "win":
      return (
        <MetricShiftVisual
          before={WIN_PROBABILITY_SHIFT.before}
          after={WIN_PROBABILITY_SHIFT.after}
          label={WIN_PROBABILITY_SHIFT.label}
        />
      );
    case "summary":
      return <SummaryVisual />;
    default:
      return null;
  }
}

export function EvidenceStage({ elapsedMs }: { elapsedMs: number }) {
  const activeStep = findActiveStep(elapsedMs);

  return (
    <div className="flex min-h-[360px] flex-1 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-xl sm:min-h-[420px]">
      <AnimatePresence mode="wait">
        {activeStep && (
          <motion.div
            key={activeStep.id}
            initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full items-center justify-center"
          >
            {renderVisual(activeStep.kind)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
