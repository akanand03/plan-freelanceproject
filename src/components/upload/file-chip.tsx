"use client";

import { motion } from "framer-motion";
import { FileText } from "lucide-react";

import type { UploadedDoc } from "@/types/agent";

export function FileChip({ doc }: { doc: UploadedDoc }) {
  return (
    <motion.div
      layout
      layoutId={`file-${doc.id}`}
      initial={{ opacity: 0, y: 16, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="relative flex items-center gap-2 overflow-hidden rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs text-white/80 backdrop-blur-xl"
    >
      <FileText className="size-3.5 shrink-0 text-cyan-300" />
      <span className="max-w-40 truncate font-medium text-white">{doc.name}</span>
      <span className="text-white/40">·</span>
      <span className="shrink-0 text-white/50">{doc.sizeLabel}</span>

      <motion.div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
        animate={{ x: ["-100%", "160%"] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "linear", repeatDelay: 0.4 }}
      />
    </motion.div>
  );
}
