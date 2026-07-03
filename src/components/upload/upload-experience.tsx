"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass } from "lucide-react";

import { DropZone } from "@/components/upload/drop-zone";
import { InvestigationExperience } from "@/components/investigation/investigation-experience";
import type { UploadedDoc } from "@/types/agent";

type Phase = "idle" | "processing";

export function UploadExperience() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [docs, setDocs] = useState<UploadedDoc[]>([]);

  function handleFilesReady(nextDocs: UploadedDoc[]) {
    setDocs(nextDocs);
    setPhase("processing");
  }

  function handleReset() {
    setPhase("idle");
    setDocs([]);
  }

  return (
    <AnimatePresence mode="wait">
      {phase === "idle" ? (
        <motion.div
          key="idle"
          exit={{ opacity: 0, scale: 0.97, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-10 px-6 py-20"
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/60">
              <Compass className="size-3.5 text-cyan-300" />
              Project Atlas
            </span>
            <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Preconstruction intelligence starts here.
            </h1>
            <p className="max-w-md text-sm text-white/50 sm:text-base">
              Drop a set of project documents and watch Project Atlas
              investigate them like a case, evidence first.
            </p>
          </div>

          <div className="w-full">
            <DropZone onFilesReady={handleFilesReady} />
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="investigating"
          initial={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1"
        >
          <InvestigationExperience docs={docs} onReset={handleReset} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
