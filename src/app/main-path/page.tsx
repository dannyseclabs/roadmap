import { AppShell } from "@/components/main-thread/app-shell"
import { PageHeader, Panel, RoadmapList } from "@/components/main-thread/ui"
import { roadmapSteps } from "@/lib/main-thread-data"

export default function MainPathPage() {
  return (
    <AppShell current="main-path">
      <PageHeader
        eyebrow="Main Path"
        title="Roadmap"
        description="The complete route from Core 2 to SOC work. Locked steps stay visible for context, not action."
      />

      <Panel title="Full Roadmap" description="Move in order. The active step gets attention first.">
        <RoadmapList steps={roadmapSteps} />
      </Panel>
    </AppShell>
  )
}
