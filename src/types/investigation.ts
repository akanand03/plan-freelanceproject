import type { LucideIcon } from "lucide-react";

export type InvestigationStepKind =
  | "reading"
  | "drawings"
  | "comparing"
  | "conflict-alert"
  | "evidence"
  | "impact"
  | "rfi"
  | "margin"
  | "win"
  | "summary"
  | "reveal";

export interface InvestigationStep {
  id: string;
  kind: InvestigationStepKind;
  label: string;
  resultLabel?: string;
  icon: LucideIcon;
  startMs: number;
  durationMs: number;
  severity?: "normal" | "warning";
}
