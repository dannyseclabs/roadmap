import { AppShell } from "@/components/main-thread/app-shell"
import { PageHeader, ParkingList, Panel } from "@/components/main-thread/ui"
import { parkingLot } from "@/lib/main-thread-data"

export default function ParkingLotPage() {
  return (
    <AppShell current="parking-lot">
      <PageHeader
        eyebrow="Parking Lot"
        title="Side Ideas Not Active Now"
        description="Good ideas can wait. This page keeps them named without letting them pull focus from the sprint."
      />

      <Panel title="Parked Ideas" description="Review dates are placeholders for now.">
        <ParkingList ideas={parkingLot} />
      </Panel>
    </AppShell>
  )
}
