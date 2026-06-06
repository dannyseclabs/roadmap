import { AppShell } from "@/components/main-thread/app-shell"
import { PageHeader, Panel, SimpleList } from "@/components/main-thread/ui"
import { rules } from "@/lib/main-thread-data"

export default function RulesPage() {
  return (
    <AppShell current="rules">
      <PageHeader
        eyebrow="Rules"
        title="Operating Constraints"
        description="The anti-chaos layer. These rules keep the system useful instead of interesting."
      />

      <div className="grid gap-4 xl:grid-cols-2">
        {rules.map((section) => (
          <Panel key={section.group} title={section.group}>
            <SimpleList items={section.items} />
          </Panel>
        ))}
      </div>
    </AppShell>
  )
}
