import type { AgentTheme } from "@/types/agent";

export const THEME_HEX: Record<AgentTheme, string> = {
  cyan: "#22d3ee",
  amber: "#fbbf24",
  violet: "#a78bfa",
  blue: "#60a5fa",
  emerald: "#34d399",
  rose: "#f472b6",
  core: "#7dd3fc",
};

interface ThemeClassSet {
  text: string;
  bg: string;
  border: string;
  glow: string;
  dot: string;
}

export const THEME_CLASSES: Record<AgentTheme, ThemeClassSet> = {
  cyan: {
    text: "text-cyan-300",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/50",
    glow: "shadow-[0_0_50px_-12px_rgba(34,211,238,0.8)]",
    dot: "bg-cyan-300",
  },
  amber: {
    text: "text-amber-300",
    bg: "bg-amber-400/10",
    border: "border-amber-400/50",
    glow: "shadow-[0_0_50px_-12px_rgba(251,191,36,0.8)]",
    dot: "bg-amber-300",
  },
  violet: {
    text: "text-violet-300",
    bg: "bg-violet-400/10",
    border: "border-violet-400/50",
    glow: "shadow-[0_0_50px_-12px_rgba(167,139,250,0.8)]",
    dot: "bg-violet-300",
  },
  blue: {
    text: "text-blue-300",
    bg: "bg-blue-400/10",
    border: "border-blue-400/50",
    glow: "shadow-[0_0_50px_-12px_rgba(96,165,250,0.8)]",
    dot: "bg-blue-300",
  },
  emerald: {
    text: "text-emerald-300",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/50",
    glow: "shadow-[0_0_50px_-12px_rgba(52,211,153,0.8)]",
    dot: "bg-emerald-300",
  },
  rose: {
    text: "text-rose-300",
    bg: "bg-rose-400/10",
    border: "border-rose-400/50",
    glow: "shadow-[0_0_50px_-12px_rgba(244,114,182,0.8)]",
    dot: "bg-rose-300",
  },
  core: {
    text: "text-sky-100",
    bg: "bg-sky-400/10",
    border: "border-sky-300/40",
    glow: "shadow-[0_0_80px_-12px_rgba(125,211,252,0.9)]",
    dot: "bg-sky-100",
  },
};
