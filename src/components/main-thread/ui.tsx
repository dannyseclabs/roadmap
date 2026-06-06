import Link from "next/link"
import {
  ArrowRight,
  Check,
  Circle,
  Clock,
  Lock,
  Minus,
  ParkingSquare,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import type { Priority, ResourceStatus, RoadmapStatus } from "@/lib/main-thread-data"
import { cn } from "@/lib/utils"

const statusStyles: Record<
  RoadmapStatus,
  {
    label: string
    className: string
    icon: typeof Check
  }
> = {
  active: {
    label: "Active",
    className: "border-[#24473f]/15 bg-[#e6eee9] text-[#24473f]",
    icon: Check,
  },
  next: {
    label: "Next",
    className: "border-[#b98b4b]/20 bg-[#f5ead8] text-[#835f2f]",
    icon: Clock,
  },
  locked: {
    label: "Locked",
    className: "border-[#b9c0ca]/40 bg-[#eef1f3] text-[#5d6877]",
    icon: Lock,
  },
  future: {
    label: "Future",
    className: "border-[#c9ced5]/50 bg-[#f4f5f6] text-[#717a86]",
    icon: Circle,
  },
}

const priorityStyles: Record<Priority, string> = {
  primary: "border-[#24473f]/15 bg-[#e6eee9] text-[#24473f]",
  secondary: "border-[#d6cdbf] bg-[#f7f1e9] text-[#6b5d4c]",
  later: "border-[#c9ced5]/50 bg-[#f4f5f6] text-[#717a86]",
}

const resourceStatusStyles: Record<ResourceStatus, string> = {
  active: "border-[#24473f]/15 bg-[#24473f] text-white",
  available: "border-[#aeb9ad]/30 bg-[#edf2ed] text-[#4f654f]",
  parked: "border-[#d2bd8f]/35 bg-[#f8efdf] text-[#7a5d31]",
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <header className="mb-6 max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7d6447]">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#101b2d] text-balance sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 text-sm leading-6 text-[#657386] sm:text-base">
        {description}
      </p>
    </header>
  )
}

export function Panel({
  title,
  description,
  children,
  className,
}: {
  title?: string
  description?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={cn(
        "rounded-lg border border-[#ded6ca] bg-[#fffaf3]/82 p-4 shadow-[0_10px_34px_rgba(35,45,60,0.05)] sm:p-5",
        className
      )}
    >
      {title ? (
        <div className="mb-4">
          <h2 className="text-base font-semibold text-[#101b2d]">{title}</h2>
          {description ? (
            <p className="mt-1 text-sm leading-6 text-[#657386]">{description}</p>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  )
}

export function StatusBadge({ status }: { status: RoadmapStatus }) {
  const styles = statusStyles[status]
  const Icon = styles.icon

  return (
    <Badge className={cn("border", styles.className)}>
      <Icon className="size-3" aria-hidden="true" />
      {styles.label}
    </Badge>
  )
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-[#26364f]">Sprint Progress</span>
        <span className="tabular-nums text-[#657386]">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[#e6ded2]">
        <div
          className="h-full rounded-full bg-[#24473f]"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}

export function TaskList({
  tasks,
}: {
  tasks: ReadonlyArray<string | { task: string; category: string }>
}) {
  return (
    <div className="grid gap-2">
      {tasks.map((item, index) => {
        const task = typeof item === "string" ? item : item.task
        const category = typeof item === "string" ? undefined : item.category

        return (
          <div
            key={task}
            className="flex min-h-12 items-center gap-3 rounded-md border border-[#e3dbcf] bg-white/66 px-3 py-2"
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-[#b6c0ba] bg-white text-xs font-semibold text-[#24473f]">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="break-words text-sm font-medium text-[#1d2b40]">
                {task}
              </p>
            </div>
            {category ? (
              <Badge className="border border-[#d6cdbf] bg-[#f7f1e9] text-[#6b5d4c]">
                {category}
              </Badge>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

export function RoadmapList({
  steps,
  compact = false,
}: {
  steps: ReadonlyArray<{ title: string; status: RoadmapStatus; note: string }>
  compact?: boolean
}) {
  return (
    <ol className="grid gap-2">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={cn(
            "grid gap-3 rounded-md border border-[#e3dbcf] bg-white/66 p-3 sm:grid-cols-[2rem_1fr_auto] sm:items-center",
            step.status === "active" && "border-[#24473f]/30 bg-[#f7fbf8]",
            compact && index > 2 && "hidden sm:grid"
          )}
        >
          <span className="flex size-8 items-center justify-center rounded-md bg-[#f0e8dc] text-sm font-semibold tabular-nums text-[#657386]">
            {index + 1}
          </span>
          <div className="min-w-0">
            <p className="break-words text-sm font-semibold text-[#1d2b40]">
              {step.title}
            </p>
            {!compact ? (
              <p className="mt-1 break-words text-sm leading-6 text-[#657386]">
                {step.note}
              </p>
            ) : null}
          </div>
          <StatusBadge status={step.status} />
        </li>
      ))}
    </ol>
  )
}

export function DecisionGate({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-lg border border-[#d6cdbf] bg-[#fffaf3] p-4">
      <p className="text-sm font-semibold text-[#101b2d]">
        Does this directly support the Main Path?
      </p>
      {!compact ? (
        <p className="mt-1 text-sm leading-6 text-[#657386]">
          Keep the answer simple. If it does not support the path, park it.
        </p>
      ) : null}
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <Link
          href="/today"
          className="flex min-h-11 items-center justify-between rounded-md bg-[#24473f] px-3 text-sm font-medium text-white outline-none transition-colors hover:bg-[#1e3c35] focus-visible:ring-2 focus-visible:ring-[#24473f]/35"
        >
          Yes To Sprint
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link
          href="/parking-lot"
          className="flex min-h-11 items-center justify-between rounded-md border border-[#d6cdbf] bg-white px-3 text-sm font-medium text-[#1d2b40] outline-none transition-colors hover:bg-[#f7f1e9] focus-visible:ring-2 focus-visible:ring-[#24473f]/35"
        >
          No To Parking Lot
          <ParkingSquare className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

export function ParkingList({
  ideas,
}: {
  ideas: ReadonlyArray<{
    title: string
    category: string
    reason: string
    reviewDate: string
  }>
}) {
  return (
    <div className="grid gap-3">
      {ideas.map((idea) => (
        <article
          key={idea.title}
          className="rounded-md border border-[#e3dbcf] bg-white/66 p-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h2 className="break-words text-sm font-semibold text-[#1d2b40]">
                {idea.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-[#7d6447]">
                {idea.category}
              </p>
            </div>
            <Badge className="border border-[#d2bd8f]/35 bg-[#f8efdf] text-[#7a5d31]">
              Review: {idea.reviewDate}
            </Badge>
          </div>
          <p className="mt-3 text-sm leading-6 text-[#657386]">{idea.reason}</p>
        </article>
      ))}
    </div>
  )
}

export function ResourceGroups({
  groups,
}: {
  groups: ReadonlyArray<{
    category: string
    resources: ReadonlyArray<{
      name: string
      purpose: string
      whenToUse: string
      priority: Priority
      status: ResourceStatus
    }>
  }>
}) {
  return (
    <div className="grid gap-3">
      {groups.map((group, index) => (
        <details
          key={group.category}
          className="rounded-lg border border-[#ded6ca] bg-[#fffaf3]/82 p-4 open:bg-white/78"
          open={index < 2}
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-[#101b2d] outline-none focus-visible:ring-2 focus-visible:ring-[#24473f]/35 [&::-webkit-details-marker]:hidden">
            {group.category}
            <Badge className="border border-[#d6cdbf] bg-[#f7f1e9] text-[#6b5d4c]">
              {group.resources.length}
            </Badge>
          </summary>
          <div className="mt-3 grid gap-2">
            {group.resources.map((resource) => (
              <ResourceRow key={resource.name} resource={resource} />
            ))}
          </div>
        </details>
      ))}
    </div>
  )
}

function ResourceRow({
  resource,
}: {
  resource: {
    name: string
    purpose: string
    whenToUse: string
    priority: Priority
    status: ResourceStatus
  }
}) {
  return (
    <div
      className={cn(
        "rounded-md border bg-white/66 p-3",
        resource.priority === "primary"
          ? "border-[#24473f]/25"
          : resource.priority === "later"
            ? "border-[#e3dbcf] opacity-75"
            : "border-[#e3dbcf]"
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="break-words text-sm font-semibold text-[#1d2b40]">
            {resource.name}
          </h3>
          <p className="mt-1 text-sm leading-6 text-[#657386]">
            {resource.purpose}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Badge className={cn("border", priorityStyles[resource.priority])}>
            {resource.priority}
          </Badge>
          <Badge className={cn("border", resourceStatusStyles[resource.status])}>
            {resource.status}
          </Badge>
        </div>
      </div>
      <p className="mt-2 text-xs leading-5 text-[#657386]">
        <span className="font-semibold text-[#31425a]">Use:</span>{" "}
        {resource.whenToUse}
      </p>
    </div>
  )
}

export function SimpleList({ items }: { items: ReadonlyArray<string> }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-[#526174]">
          <Minus className="mt-2 size-3 shrink-0 text-[#24473f]" aria-hidden="true" />
          <span className="break-words">{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function Metric({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="rounded-md border border-[#e3dbcf] bg-white/66 p-3">
      <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#7d6447]">
        {label}
      </p>
      <p className="mt-2 break-words text-sm font-semibold text-[#1d2b40]">
        {value}
      </p>
    </div>
  )
}
