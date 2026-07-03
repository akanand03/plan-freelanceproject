"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

import { PROJECT } from "@/lib/dashboard-data";

export function DashboardHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between"
    >
      <div className="flex flex-col gap-2">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-1.5 text-xs text-white/40 transition-colors hover:text-white/70"
        >
          <ArrowLeft className="size-3.5" />
          Project Atlas
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {PROJECT.name}
        </h1>
        <p className="text-sm text-white/50">
          {PROJECT.client} · {PROJECT.location}
        </p>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200">
        <Sparkles className="size-3.5" />
        Analyzed {PROJECT.analyzedAt}
      </div>
    </motion.div>
  );
}
