import {
  Banknote,
  CalendarClock,
  Calculator,
  FileSearch,
  FileText,
  Radar,
  ShieldAlert,
} from "lucide-react";

import type { AgentDefinition, AgentStatus, AgentTheme } from "@/types/agent";

export const AGENTS: AgentDefinition[] = [
  {
    id: "coordinator",
    name: "Coordinator Agent",
    role: "Orchestrates every specialist agent and synthesizes the final proposal.",
    icon: Radar,
    theme: "core",
    startMs: 0,
    durationMs: 9800,
    logs: [
      { atMs: 0, text: "Reviewing upload and assigning tasks to specialist agents" },
      { atMs: 1400, text: "Document Agent engaged — parsing source files" },
      { atMs: 3600, text: "Fanning out to Risk, Estimator & Scheduling agents" },
      { atMs: 6500, text: "Finance Agent engaged — modeling project costs" },
      { atMs: 8400, text: "Consolidating findings into a single proposal" },
      { atMs: 9700, text: "All agents reporting complete — synthesis finished" },
    ],
  },
  {
    id: "document",
    name: "Document Agent",
    role: "Reads every sheet and spec section to structure the raw upload.",
    icon: FileText,
    theme: "cyan",
    nodeLabel: "Drawings & Specs",
    startMs: 200,
    durationMs: 3200,
    logs: [
      { atMs: 200, text: "Parsing uploaded PDF set…" },
      { atMs: 900, text: "Detected drawing index and 6 spec sections" },
      { atMs: 1800, text: "Extracting callouts and dimension strings" },
      { atMs: 2600, text: "Cross-referencing sheet revisions" },
      { atMs: 3300, text: "212 elements indexed — parsing complete" },
    ],
  },
  {
    id: "risk",
    name: "Risk Agent",
    role: "Flags ambiguous scope language and cross-checks addenda.",
    icon: ShieldAlert,
    theme: "amber",
    nodeLabel: "Risk Register",
    startMs: 3500,
    durationMs: 2300,
    logs: [
      { atMs: 3500, text: "Scanning scope language for ambiguity…" },
      { atMs: 4300, text: "Flagged 4 potential exclusions" },
      { atMs: 5100, text: "Cross-checking addenda for conflicts" },
      { atMs: 5750, text: "Risk profile ready — 2 high, 3 medium" },
    ],
  },
  {
    id: "estimator",
    name: "Estimator Agent",
    role: "Builds a quantity takeoff and rough order of magnitude.",
    icon: Calculator,
    theme: "violet",
    nodeLabel: "Cost Model",
    startMs: 3700,
    durationMs: 2700,
    logs: [
      { atMs: 3700, text: "Matching quantities to historical cost data…" },
      { atMs: 4600, text: "Building preliminary takeoff" },
      { atMs: 5600, text: "Applying regional labor rates" },
      { atMs: 6350, text: "212 line items estimated — ROM $4.2M" },
    ],
  },
  {
    id: "scheduling",
    name: "Scheduling Agent",
    role: "Sequences milestones and trade dependencies.",
    icon: CalendarClock,
    theme: "blue",
    nodeLabel: "Project Timeline",
    startMs: 3900,
    durationMs: 2400,
    logs: [
      { atMs: 3900, text: "Sequencing major milestones…" },
      { atMs: 4700, text: "Modeling trade dependencies" },
      { atMs: 5600, text: "Estimated duration: 14 months" },
      { atMs: 6250, text: "Critical path identified" },
    ],
  },
  {
    id: "finance",
    name: "Finance Agent",
    role: "Applies escalation, contingency, and cash flow modeling.",
    icon: Banknote,
    theme: "emerald",
    nodeLabel: "Financial Model",
    startMs: 6500,
    durationMs: 1800,
    logs: [
      { atMs: 6500, text: "Applying escalation & contingency…" },
      { atMs: 7300, text: "Modeling cash flow across 14 months" },
      { atMs: 8250, text: "Contingency set at 8% — financial model ready" },
    ],
  },
  {
    id: "proposal",
    name: "Proposal Agent",
    role: "Compiles every agent's findings into a client-ready draft.",
    icon: FileSearch,
    theme: "rose",
    nodeLabel: "Proposal Draft",
    startMs: 8400,
    durationMs: 1300,
    logs: [
      { atMs: 8400, text: "Compiling findings from all agents…" },
      { atMs: 9000, text: "Drafting executive summary" },
      { atMs: 9650, text: "Proposal outline ready for review" },
    ],
  },
];

export const COORDINATOR = AGENTS.find((agent) => agent.id === "coordinator")!;
export const SPECIALISTS = AGENTS.filter((agent) => agent.id !== "coordinator");

export const TOTAL_SIMULATION_MS = Math.max(
  ...AGENTS.map((agent) => agent.startMs + agent.durationMs)
);

export function getAgentStatus(agent: AgentDefinition, elapsedMs: number): AgentStatus {
  if (elapsedMs < agent.startMs) return "queued";
  if (elapsedMs < agent.startMs + agent.durationMs) return "active";
  return "done";
}

export function getAgentProgress(agent: AgentDefinition, elapsedMs: number): number {
  if (elapsedMs <= agent.startMs) return 0;
  if (elapsedMs >= agent.startMs + agent.durationMs) return 100;
  return ((elapsedMs - agent.startMs) / agent.durationMs) * 100;
}

interface MasterLogEntry {
  atMs: number;
  agentName: string;
  theme: AgentTheme;
  text: string;
}

const MASTER_LOG: MasterLogEntry[] = AGENTS.flatMap((agent) =>
  agent.logs.map((log) => ({
    atMs: log.atMs,
    agentName: agent.name,
    theme: agent.theme,
    text: log.text,
  }))
).sort((a, b) => a.atMs - b.atMs);

export function getMasterLogEntry(elapsedMs: number): MasterLogEntry | null {
  let current: MasterLogEntry | null = null;
  for (const entry of MASTER_LOG) {
    if (entry.atMs <= elapsedMs) current = entry;
    else break;
  }
  return current;
}

export const ROM_BASE = 4_200_000;
export const CONTINGENCY_RATE = 0.08;

const ESTIMATOR = AGENTS.find((agent) => agent.id === "estimator")!;
const FINANCE = AGENTS.find((agent) => agent.id === "finance")!;
const RISK = AGENTS.find((agent) => agent.id === "risk")!;
const SCHEDULING = AGENTS.find((agent) => agent.id === "scheduling")!;

export function getProjectValue(elapsedMs: number): number {
  const estProgress = getAgentProgress(ESTIMATOR, elapsedMs) / 100;
  const finProgress = getAgentProgress(FINANCE, elapsedMs) / 100;
  const base = ROM_BASE * estProgress;
  return base * (1 + CONTINGENCY_RATE * finProgress);
}

const RISK_HIGH_TOTAL = 2;
const RISK_MEDIUM_TOTAL = 3;

export function getRiskCounts(elapsedMs: number) {
  const progress = getAgentProgress(RISK, elapsedMs) / 100;
  return {
    high: Math.round(RISK_HIGH_TOTAL * progress),
    medium: Math.round(RISK_MEDIUM_TOTAL * progress),
  };
}

export const PROJECT_DURATION_MONTHS = 14;

export const PROJECT_MILESTONES = [
  { label: "Mobilization", monthOffset: 0 },
  { label: "Foundations", monthOffset: 2 },
  { label: "Structure", monthOffset: 5 },
  { label: "Envelope", monthOffset: 8 },
  { label: "MEP Rough-in", monthOffset: 10 },
  { label: "Finishes", monthOffset: 12 },
  { label: "Closeout", monthOffset: 14 },
];

export function getRevealedMilestoneCount(elapsedMs: number): number {
  const progress = getAgentProgress(SCHEDULING, elapsedMs) / 100;
  return Math.round(progress * PROJECT_MILESTONES.length);
}

const PDF_NAME_POOL = [
  "A-101 Floor Plan",
  "S-201 Structural Notes",
  "M-301 Mechanical Schedule",
  "E-401 Electrical Riser",
  "Spec Division 09 - Finishes",
  "Addendum 02",
];

export function mockPageCount(): number {
  return 8 + Math.floor(Math.random() * 56);
}

export function pickMockName(index: number): string {
  return PDF_NAME_POOL[index % PDF_NAME_POOL.length];
}
