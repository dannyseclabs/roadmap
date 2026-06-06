import { AppShell } from "@/components/main-thread/app-shell"
import {
  DecisionGate,
  Metric,
  PageHeader,
  Panel,
  ProgressBar,
  RoadmapList,
  TaskList,
} from "@/components/main-thread/ui"
import {
  overview,
  roadmapSteps,
  sprintTasks,
  topTasks,
} from "@/lib/main-thread-data"

export default function DashboardPage() {
  const activeStep = roadmapSteps.find((step) => step.status === "active")

  return (
    <AppShell current="dashboard">
      <PageHeader
        eyebrow="Dashboard"
        title="Main Thread"
        description="One calm place to see what matters today. No archive browsing, no side quests."
      />

      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <Panel title="Current Sprint" description={overview.sprintGoal}>
          <ProgressBar value={overview.progress} />
          <div className="mt-4">
            <TaskList tasks={sprintTasks} />
          </div>
        </Panel>

        <Panel title="Today's Top 3" description="The only priorities that need to be visible right now.">
          <TaskList tasks={topTasks} />
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Panel title="Active Step" description="The current Main Path commitment.">
          <div className="grid gap-3 sm:grid-cols-3">
            <Metric label="Mode" value={overview.mode} />
            <Metric label="Sprint" value={overview.sprint} />
            <Metric label="Rule" value={overview.rule} />
          </div>
          {activeStep ? (
            <div className="mt-4">
              <RoadmapList steps={[activeStep]} compact />
            </div>
          ) : null}
        </Panel>

        <Panel title="Quick Decision Gate">
          <DecisionGate compact />
        </Panel>
      </div>
    </AppShell>
  )
}
