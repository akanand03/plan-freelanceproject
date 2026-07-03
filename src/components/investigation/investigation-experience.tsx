"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useElapsedTimer } from "@/hooks/use-elapsed-timer";
import { TOTAL_INVESTIGATION_MS } from "@/lib/investigation-data";
import { GO_NO_GO, PROJECT } from "@/lib/dashboard-data";
import { CaseTimeline } from "@/components/investigation/case-timeline";
import { EvidenceStage } from "@/components/investigation/evidence-stage";
import type { UploadedDoc } from "@/types/agent";

function formatElapsed(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

interface InvestigationExperienceProps {
  docs: UploadedDoc[];
  onReset: () => void;
}

export function InvestigationExperience({ docs, onReset }: InvestigationExperienceProps) {
  const { elapsedMs, complete } = useElapsedTimer(true, TOTAL_INVESTIGATION_MS);
  const totalPages = useMemo(() => docs.reduce((sum, doc) => sum + doc.pages, 0), [docs]);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-3 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs text-white/40">
        <span>
          <span className="font-medium text-white/70">{docs.length}</span> documents ·{" "}
          <span className="font-medium text-white/70">{totalPages}</span> pages
        </span>
        <span>
          Elapsed <span className="font-mono text-white/70">{formatElapsed(elapsedMs)}</span>
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!complete ? (
          <motion.div
            key="investigating"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-[300px_1fr]"
          >
            <div className="order-2 lg:order-1 lg:pt-2">
              <CaseTimeline elapsedMs={elapsedMs} />
            </div>
            <div className="order-1 lg:order-2">
              <EvidenceStage elapsedMs={elapsedMs} />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="verdict"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col items-center justify-center gap-5 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex size-16 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300"
            >
              <CheckCircle2 className="size-8" />
            </motion.div>
            <div>
              <p className="text-xs uppercase tracking-wide text-white/40">{PROJECT.name}</p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight text-amber-300 sm:text-4xl">
                {GO_NO_GO.verdict}
              </h2>
              <p className="mt-2 font-mono text-sm text-white/40">
                {GO_NO_GO.confidenceScore}/100 confidence
              </p>
            </div>
            <p className="max-w-md text-sm text-white/50">
              One material conflict found, priced, and drafted into an RFI — margin and win
              probability were recalculated with that risk included.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button
                size="lg"
                className="gap-2 bg-white text-black hover:bg-white/85"
                render={<Link href="/dashboard" />}
                nativeButton={false}
              >
                View executive dashboard
                <ArrowRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-white/15 bg-white/5 text-white hover:bg-white/10"
                onClick={onReset}
              >
                <RotateCcw className="size-4" />
                Investigate another project
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
