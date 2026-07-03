import type { LucideIcon } from "lucide-react";

export type AgentId =
  | "coordinator"
  | "document"
  | "risk"
  | "estimator"
  | "finance"
  | "scheduling"
  | "proposal";

export type AgentStatus = "queued" | "active" | "done";

export type AgentTheme = "cyan" | "amber" | "violet" | "blue" | "emerald" | "rose" | "core";

export interface AgentLog {
  /** Milliseconds from the start of the whole simulation. */
  atMs: number;
  text: string;
}

export interface AgentDefinition {
  id: AgentId;
  name: string;
  role: string;
  icon: LucideIcon;
  theme: AgentTheme;
  /** Label for the knowledge-graph node this agent produces. Absent for the coordinator, which is the core. */
  nodeLabel?: string;
  startMs: number;
  durationMs: number;
  logs: AgentLog[];
}

export interface UploadedDoc {
  id: string;
  name: string;
  sizeLabel: string;
  pages: number;
}
