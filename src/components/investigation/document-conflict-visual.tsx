"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

import { CONFLICT_DOCUMENTS } from "@/lib/investigation-data";

type ConflictDoc = typeof CONFLICT_DOCUMENTS.left;

function DocCard({ doc }: { doc: ConflictDoc }) {
  const [before, after] = doc.excerpt.split(doc.highlight);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex-1 rounded-2xl border border-amber-400/25 bg-white/[0.03] p-5 backdrop-blur-xl"
    >
      <p className="mb-2 text-xs font-medium text-white/50">{doc.meta}</p>
      <h4 className="mb-3 text-sm font-semibold text-white">{doc.name}</h4>
      <p className="text-sm leading-relaxed text-white/60">
        {before}
        <motion.mark
          initial={{ backgroundColor: "rgba(251,191,36,0)" }}
          animate={{ backgroundColor: "rgba(251,191,36,0.28)" }}
          transition={{ delay: 1, duration: 0.5 }}
          className="rounded px-1 text-amber-200"
        >
          {doc.highlight}
        </motion.mark>
        {after}
      </p>
    </motion.div>
  );
}

export function DocumentConflictVisual() {
  return (
    <div className="flex w-full max-w-3xl flex-col items-stretch gap-4 sm:flex-row">
      <DocCard doc={CONFLICT_DOCUMENTS.left} />

      <div className="hidden w-14 shrink-0 items-center justify-center sm:flex">
        <svg width="56" height="80" viewBox="0 0 56 80" className="overflow-visible" aria-hidden>
          <motion.path
            d="M 0 20 C 28 20, 28 60, 56 60"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.8 }}
            transition={{ delay: 1.3, duration: 0.9, ease: "easeInOut" }}
          />
          <motion.circle
            r="3"
            fill="#fbbf24"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              cx: [0, 56],
              cy: [20, 60],
            }}
            transition={{
              delay: 2.2,
              duration: 1.4,
              repeat: Infinity,
              repeatDelay: 0.8,
              ease: "easeInOut",
            }}
          />
        </svg>
      </div>

      <div className="flex items-center justify-center sm:hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1.3, duration: 0.5 }}
        >
          <ArrowDown className="size-5 text-amber-300" />
        </motion.div>
      </div>

      <DocCard doc={CONFLICT_DOCUMENTS.right} />
    </div>
  );
}
