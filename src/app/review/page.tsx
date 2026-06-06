import { AppShell } from "@/components/main-thread/app-shell"
import { PageHeader, Panel, SimpleList } from "@/components/main-thread/ui"
import { reviewQuestions, wins } from "@/lib/main-thread-data"

export default function ReviewPage() {
  return (
    <AppShell current="review">
      <PageHeader
        eyebrow="Review"
        title="Weekly Review"
        description="A quiet checkpoint for evidence, distractions, and what should remain parked."
      />

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Review Questions" description="Answer these before changing the system.">
          <SimpleList items={reviewQuestions} />
        </Panel>

        <Panel title="Progress Log / Wins" description="Recent proof that the Main Path is moving.">
          <SimpleList items={wins} />
        </Panel>
      </div>
    </AppShell>
  )
}
