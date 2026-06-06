import { AppShell } from "@/components/main-thread/app-shell"
import {
  PageHeader,
  Panel,
  ProgressBar,
  SimpleList,
  TaskList,
} from "@/components/main-thread/ui"
import {
  allowedActivities,
  overview,
  sprintTasks,
  topTasks,
} from "@/lib/main-thread-data"

export default function TodayPage() {
  return (
    <AppShell current="today">
      <PageHeader
        eyebrow="Today"
        title="Daily Execution"
        description="A short operating view for today: top 3, small allowed actions, and the sprint checklist."
      />

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Panel title="Today's Top 3" description="Exactly three task slots. No hidden fourth priority.">
          <TaskList tasks={topTasks} />
        </Panel>

        <Panel title="Sprint Checklist" description={overview.sprintGoal}>
          <ProgressBar value={overview.progress} />
          <div className="mt-4">
            <TaskList tasks={sprintTasks} />
          </div>
        </Panel>
      </div>

      <Panel
        className="mt-4"
        title="Allowed In The Meantime"
        description="Low-risk actions that support energy without becoming new projects."
      >
        <SimpleList items={allowedActivities} />
      </Panel>
    </AppShell>
  )
}
