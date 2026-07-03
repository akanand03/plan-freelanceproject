export const PROJECT = {
  name: "Westbrook Corporate Campus — Building C",
  client: "Westbrook Development Partners",
  location: "Westbrook, MA",
  size: "118,000 SF",
  deliveryMethod: "Design-Bid-Build",
  bidDueDate: "Aug 14, 2026",
  analyzedAt: "Jul 3, 2026 · 2:14 PM",
  documents: 6,
  pages: 128,
  lineItems: 212,
  romValue: "$4.5M",
  scheduleMonths: 14,
};

export const GO_NO_GO = {
  verdict: "Conditional Go" as const,
  tone: "caution" as const,
  confidenceScore: 82,
  support: [
    "68% historical win rate on comparable Class A office builds",
    "Projected margin of 15.1% exceeds the 12% company threshold",
    "Document set is thorough — drawings, specs, and addenda all present",
  ],
  caution: [
    "2 high-severity risks need clarification before submission",
    "Structural calculations for Building C have not been provided",
    "Foundation scope in Addendum 02 reads as ambiguous",
  ],
};

export const WIN_PROBABILITY = {
  percent: 71,
  sectorAverage: 54,
  factors: [
    { label: "Client relationship", value: "Strong", tone: "positive" as const },
    { label: "Scope fit", value: "High", tone: "positive" as const },
    { label: "Competitive field", value: "3 bidders", tone: "neutral" as const },
    { label: "Schedule pressure", value: "Moderate", tone: "caution" as const },
  ],
};

export const MARGIN_PREDICTION = {
  low: 13.4,
  expected: 15.1,
  high: 16.8,
  target: 12,
  basis: "Based on 212 estimated line items and 4 comparable historical projects",
};

export const EXECUTIVE_SUMMARY = {
  paragraph:
    "Westbrook Corporate Campus — Building C is a 118,000 SF Class A office build-out in Westbrook, MA, procured design-bid-build with a 14-month schedule. Project Atlas parsed 6 documents (128 pages) and produced a $4.5M rough order of magnitude across 212 estimated line items. Scope is well-documented overall, though 2 high-severity risks and 4 open information requests should be resolved before submission. Historical performance on comparable projects points to a strong win probability with margin above the company's 12% threshold.",
  facts: [
    { label: "Size", value: "118,000 SF" },
    { label: "Delivery", value: "Design-Bid-Build" },
    { label: "Bid due", value: "Aug 14, 2026" },
    { label: "ROM", value: "$4.5M" },
  ],
};

export type Severity = "critical" | "important" | "minor";

export const MISSING_INFORMATION: { item: string; severity: Severity; note: string }[] = [
  {
    item: "Structural calculations — Building C",
    severity: "critical",
    note: "Referenced in S-201 but not included in upload",
  },
  {
    item: "Geotechnical report",
    severity: "critical",
    note: "Required to confirm foundation design assumptions",
  },
  {
    item: "Owner's insurance requirements",
    severity: "important",
    note: "Needed to finalize general conditions pricing",
  },
  {
    item: "Common area finish schedule",
    severity: "minor",
    note: "Spec Division 09 references a schedule not attached",
  },
];

export interface RiskItem {
  label: string;
  category: string;
  likelihood: 1 | 2 | 3 | 4;
  impact: 1 | 2 | 3 | 4;
}

export const RISKS: RiskItem[] = [
  { label: "Ambiguous foundation scope", category: "Scope", likelihood: 4, impact: 4 },
  { label: "Owner-furnished equipment boundary unclear", category: "Scope", likelihood: 3, impact: 4 },
  { label: "Long-lead MEP equipment", category: "Schedule", likelihood: 3, impact: 3 },
  { label: "Electrical subcontractor availability", category: "Schedule", likelihood: 3, impact: 2 },
  { label: "Winter concrete pour exposure", category: "Weather", likelihood: 2, impact: 3 },
];

export const PROJECT_BRAIN = {
  documents: 6,
  pages: 128,
  elements: 212,
  entities: 45,
};

export const TIMELINE_PHASES = [
  { label: "Mobilization", startMonth: 0, endMonth: 1 },
  { label: "Foundations", startMonth: 1, endMonth: 3 },
  { label: "Structure", startMonth: 3, endMonth: 6 },
  { label: "Envelope", startMonth: 5, endMonth: 8 },
  { label: "MEP Rough-in", startMonth: 7, endMonth: 10 },
  { label: "Finishes", startMonth: 10, endMonth: 13 },
  { label: "Closeout", startMonth: 13, endMonth: 14 },
];

export const TIMELINE_TOTAL_MONTHS = 14;

export interface HistoricalProject {
  name: string;
  location: string;
  similarity: number;
  outcome: "won" | "lost";
  margin: number | null;
  size: string;
}

export const HISTORICAL_PROJECTS: HistoricalProject[] = [
  { name: "Ridgeline Office Park — Bldg 2", location: "Framingham, MA", similarity: 91, outcome: "won", margin: 14.6, size: "104,000 SF" },
  { name: "Corporate HQ Renovation", location: "Braintree, MA", similarity: 87, outcome: "won", margin: 12.9, size: "96,000 SF" },
  { name: "Meridian Business Center", location: "Nashua, NH", similarity: 79, outcome: "lost", margin: null, size: "132,000 SF" },
  { name: "Sable Creek Office Campus", location: "Worcester, MA", similarity: 74, outcome: "won", margin: 15.8, size: "121,000 SF" },
];
