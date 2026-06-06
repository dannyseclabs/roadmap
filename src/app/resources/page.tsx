import { AppShell } from "@/components/main-thread/app-shell"
import { PageHeader, Panel, ResourceGroups } from "@/components/main-thread/ui"
import { learningCategories } from "@/lib/main-thread-data"

export default function ResourcesPage() {
  return (
    <AppShell current="resources">
      <PageHeader
        eyebrow="Resources"
        title="Learning Arsenal"
        description="Resources that support the Main Path. Use them deliberately, not impulsively."
      />

      <Panel
        title="Main Path Support Only"
        description="Categories use progressive disclosure so the page stays quiet. Primary items are strongest; later items stay muted."
      >
        <ResourceGroups groups={learningCategories} />
      </Panel>
    </AppShell>
  )
}
