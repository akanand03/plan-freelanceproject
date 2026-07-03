import {
  AlertTriangle,
  Banknote,
  FileEdit,
  FileText,
  GitCompare,
  PencilRuler,
  ScanSearch,
  Sparkles,
  Target,
  TrendingDown,
} from "lucide-react";

import type { InvestigationStep } from "@/types/investigation";

export const INVESTIGATION_STEPS: InvestigationStep[] = [
  {
    id: "reading",
    kind: "reading",
    label: "Reading 128 construction pages",
    resultLabel: "6 documents indexed",
    icon: FileText,
    startMs: 0,
    durationMs: 2400,
  },
  {
    id: "drawings",
    kind: "drawings",
    label: "Understanding drawings",
    resultLabel: "212 elements detected",
    icon: PencilRuler,
    startMs: 2400,
    durationMs: 2200,
  },
  {
    id: "comparing",
    kind: "comparing",
    label: "Comparing specifications with drawings",
    resultLabel: "S-201 cross-checked against Addendum 02",
    icon: GitCompare,
    startMs: 4600,
    durationMs: 2400,
  },
  {
    id: "conflict",
    kind: "conflict-alert",
    label: "Conflict detected",
    resultLabel: "Foundation design basis disagrees across documents",
    icon: AlertTriangle,
    startMs: 7000,
    durationMs: 1600,
    severity: "warning",
  },
  {
    id: "evidence",
    kind: "evidence",
    label: "Cross-referencing S-201 and Addendum 02",
    resultLabel: "Bearing capacity assumption contradicted",
    icon: ScanSearch,
    startMs: 8600,
    durationMs: 4200,
    severity: "warning",
  },
  {
    id: "impact",
    kind: "impact",
    label: "Estimating financial impact",
    resultLabel: "$420,000 potential change order",
    icon: Banknote,
    startMs: 12800,
    durationMs: 2400,
    severity: "warning",
  },
  {
    id: "rfi",
    kind: "rfi",
    label: "Drafting RFI-014",
    resultLabel: "Foundation design basis — ready for review",
    icon: FileEdit,
    startMs: 15200,
    durationMs: 2600,
  },
  {
    id: "margin",
    kind: "margin",
    label: "Recalculating project margin",
    resultLabel: "15.1% expected margin",
    icon: TrendingDown,
    startMs: 17800,
    durationMs: 2200,
  },
  {
    id: "win",
    kind: "win",
    label: "Updating win probability",
    resultLabel: "71% — still above sector average",
    icon: Target,
    startMs: 20000,
    durationMs: 2200,
  },
  {
    id: "summary",
    kind: "summary",
    label: "Generating executive summary",
    resultLabel: "Summary ready",
    icon: Sparkles,
    startMs: 22200,
    durationMs: 2800,
  },
  {
    id: "reveal",
    kind: "reveal",
    label: "Investigation complete",
    icon: Sparkles,
    startMs: 25000,
    durationMs: 1200,
  },
];

export const TOTAL_INVESTIGATION_MS = Math.max(
  ...INVESTIGATION_STEPS.map((step) => step.startMs + step.durationMs)
);

export const DOCUMENT_SCAN_LIST = [
  "A-101 Floor Plan",
  "S-201 Structural Notes",
  "M-301 Mechanical Schedule",
  "E-401 Electrical Riser",
  "Spec Division 09 — Finishes",
  "Addendum 02",
];

export const CONFLICT_DOCUMENTS = {
  left: {
    name: "S-201 — Structural Notes",
    meta: "Original issue · Sheet S-201",
    excerpt:
      "FOUNDATION NOTES: Spread footings on undisturbed soil, assumed net allowable bearing pressure = 3,000 PSF. See structural details 3/S-201 and 4/S-201.",
    highlight: "assumed net allowable bearing pressure = 3,000 PSF",
  },
  right: {
    name: "Addendum 02",
    meta: "Issued 4/12/2026 · Geotechnical clarification",
    excerpt:
      "Per geotechnical report dated 4/12/2026, subsurface conditions in the northeast quadrant do not meet the bearing capacity assumed in the structural drawings. Contractor shall include an allowance for deep foundation elements (helical piles) in this area.",
    highlight: "do not meet the bearing capacity assumed in the structural drawings",
  },
};

export const FINANCIAL_IMPACT = {
  amount: 420_000,
  label: "Potential change order",
  detail: "Deep foundation allowance — northeast quadrant",
};

export const GENERATED_RFI = {
  number: "RFI-014",
  title: "Foundation Design Basis — S-201 vs. Addendum 02",
  body: "Structural drawing S-201 assumes spread footings at 3,000 PSF bearing capacity. Addendum 02 indicates geotechnical conditions may not support this assumption in the northeast quadrant and references potential deep foundations. Please confirm final foundation design basis prior to bid submission.",
  status: "Draft ready for review",
};

export const MARGIN_SHIFT = {
  before: 16.4,
  after: 15.1,
  label: "Expected margin",
};

export const WIN_PROBABILITY_SHIFT = {
  before: 76,
  after: 71,
  label: "Win probability",
};

export const INVESTIGATION_SUMMARY =
  "Westbrook Corporate Campus — Building C is a 118,000 SF Class A office build-out with a 14-month schedule and a $4.5M rough order of magnitude. One material conflict was found: the structural drawings and Addendum 02 disagree on foundation bearing capacity, carrying a potential $420,000 change order. An RFI has been drafted to resolve it before bid submission. With that risk priced in, the project still clears the company's margin threshold and win probability remains above the sector average — supporting a Conditional Go.";
