"use client";

import { motion } from "framer-motion";
import { ArrowRight, Banknote, TriangleAlert } from "lucide-react";

import { CountUp } from "@/components/investigation/count-up";
import {
  DOCUMENT_SCAN_LIST,
  FINANCIAL_IMPACT,
  GENERATED_RFI,
  INVESTIGATION_SUMMARY,
} from "@/lib/investigation-data";
import { cn } from "@/lib/utils";

export function ReadingVisual() {
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-6xl font-semibold tabular-nums text-white">
          <CountUp from={0} to={128} duration={2} />
        </span>
        <span className="text-lg text-white/30">/ 128 pages</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        {DOCUMENT_SCAN_LIST.map((name, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, filter: "blur(4px)" }}
            animate={{ opacity: [0, 1, 1, 0.25], filter: ["blur(4px)", "blur(0px)", "blur(0px)", "blur(1px)"] }}
            transition={{ duration: 1.6, delay: i * 0.28, times: [0, 0.25, 0.7, 1] }}
            className="font-mono text-sm text-cyan-200/70"
          >
            {name}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function DrawingsVisual() {
  const markers: [number, number][] = [
    [55, 40],
    [135, 40],
    [55, 100],
    [135, 100],
  ];

  return (
    <div className="flex flex-col items-center gap-6">
      <svg viewBox="0 0 190 140" className="h-auto w-72" aria-hidden>
        <motion.rect
          x="10"
          y="10"
          width="170"
          height="120"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
        <motion.line
          x1="95"
          y1="10"
          x2="95"
          y2="130"
          stroke="#22d3ee"
          strokeWidth="1"
          opacity={0.5}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        />
        <motion.line
          x1="10"
          y1="70"
          x2="180"
          y2="70"
          stroke="#22d3ee"
          strokeWidth="1"
          opacity={0.5}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
        />
        {markers.map(([cx, cy], i) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="4"
            fill="#22d3ee"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.3 + i * 0.15, type: "spring", stiffness: 300 }}
          />
        ))}
      </svg>
      <p className="text-sm text-white/50">Mapping rooms, callouts, and dimension strings…</p>
    </div>
  );
}

export function ComparingVisual() {
  return (
    <div className="flex w-full max-w-md items-stretch gap-4">
      {["Drawings", "Specifications"].map((label, i) => (
        <div
          key={label}
          className="relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-4"
        >
          <span className="text-xs uppercase tracking-wide text-white/40">{label}</span>
          <div className="mt-3 flex flex-col gap-2">
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="h-2 rounded-full bg-white/10"
                style={{ width: `${70 - row * 15}%` }}
              />
            ))}
          </div>
          <motion.div
            className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-cyan-400/25 to-transparent"
            animate={{ y: ["-30%", "230%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay: i * 0.25 }}
          />
        </div>
      ))}
    </div>
  );
}

export function ConflictAlertVisual() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex size-20 items-center justify-center">
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute inset-0 rounded-full border-2 border-amber-400/50"
            animate={{ scale: [1, 2], opacity: [0.6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.7, ease: "easeOut" }}
          />
        ))}
        <div className="flex size-16 items-center justify-center rounded-full bg-amber-400/15 text-amber-300">
          <TriangleAlert className="size-8" />
        </div>
      </div>
      <motion.h3
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 260 }}
        className="text-2xl font-semibold text-amber-300"
      >
        Conflict Detected
      </motion.h3>
      <p className="text-sm text-white/50">Structural drawings disagree with a later addendum</p>
    </div>
  );
}

export function ImpactVisual() {
  return (
    <div className="flex flex-col items-center gap-3">
      <Banknote className="size-8 text-amber-300" />
      <div className="font-mono text-5xl font-semibold tabular-nums text-white">
        <CountUp from={0} to={FINANCIAL_IMPACT.amount} duration={1.6} prefix="$" />
      </div>
      <p className="text-sm text-amber-300/80">{FINANCIAL_IMPACT.label}</p>
      <p className="text-xs text-white/40">{FINANCIAL_IMPACT.detail}</p>
    </div>
  );
}

export function RfiVisual() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-xs text-cyan-300">{GENERATED_RFI.number}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[0.65rem] font-medium text-emerald-300"
        >
          {GENERATED_RFI.status}
        </motion.span>
      </div>
      <motion.h3
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-2 text-lg font-semibold text-white"
      >
        {GENERATED_RFI.title}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-sm leading-relaxed text-white/60"
      >
        {GENERATED_RFI.body}
      </motion.p>
    </div>
  );
}

interface MetricShiftVisualProps {
  before: number;
  after: number;
  label: string;
  suffix?: string;
}

export function MetricShiftVisual({ before, after, label, suffix = "%" }: MetricShiftVisualProps) {
  const decimals = after % 1 !== 0 ? 1 : 0;

  return (
    <div className="flex flex-col items-center gap-4">
      <span className="text-xs uppercase tracking-wide text-white/40">{label}</span>
      <div className="flex items-center gap-4">
        <span className="font-mono text-3xl text-white/30 line-through decoration-white/20">
          {before}
          {suffix}
        </span>
        <ArrowRight className="size-5 text-white/30" />
        <span
          className={cn(
            "font-mono text-4xl font-semibold tabular-nums",
            after < before ? "text-amber-300" : "text-emerald-300"
          )}
        >
          <CountUp from={before} to={after} decimals={decimals} duration={1.4} />
          {suffix}
        </span>
      </div>
    </div>
  );
}

export function SummaryVisual() {
  const sentences = INVESTIGATION_SUMMARY.split(". ").map((sentence, i, arr) =>
    i < arr.length - 1 ? `${sentence}.` : sentence
  );

  return (
    <p className="max-w-lg text-sm leading-relaxed text-white/70">
      {sentences.map((sentence, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.5, duration: 0.6 }}
        >
          {sentence}{" "}
        </motion.span>
      ))}
    </p>
  );
}
