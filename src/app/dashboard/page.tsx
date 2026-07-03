import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { GoNoGoPanel } from "@/components/dashboard/go-no-go-panel";
import { WinProbabilityPanel } from "@/components/dashboard/win-probability-panel";
import { MarginPredictionPanel } from "@/components/dashboard/margin-prediction-panel";
import { ExecutiveSummaryPanel } from "@/components/dashboard/executive-summary-panel";
import { MissingInformationPanel } from "@/components/dashboard/missing-information-panel";
import { RiskHeatmapPanel } from "@/components/dashboard/risk-heatmap-panel";
import { ProjectBrainPanel } from "@/components/dashboard/project-brain-panel";
import { TimelinePanel } from "@/components/dashboard/timeline-panel";
import { HistoricalProjectsPanel } from "@/components/dashboard/historical-projects-panel";

export default function DashboardPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-10 sm:px-6">
      <DashboardHeader />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        <GoNoGoPanel index={0} />
        <WinProbabilityPanel index={1} />
        <MarginPredictionPanel index={2} />
        <ExecutiveSummaryPanel index={3} />
        <MissingInformationPanel index={4} />
        <RiskHeatmapPanel index={5} />
        <ProjectBrainPanel index={6} />
        <TimelinePanel index={7} />
        <HistoricalProjectsPanel index={8} />
      </div>
    </div>
  );
}
