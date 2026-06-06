import {
  ArrowRight,
  BookOpen,
  Check,
  Circle,
  Clock,
  ExternalLink,
  Flag,
  Lock,
  MapPinned,
  ParkingSquare,
  ShieldCheck,
  Target,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

const roadmapSteps = [
  {
    title: "CompTIA A+ Core 2",
    status: "active",
    note: "Current certification focus",
  },
  {
    title: "Active Directory documentation",
    status: "next",
    note: "Turn practice into evidence",
  },
  {
    title: "CV + LinkedIn",
    status: "locked",
    note: "Unlock after Core 2 rhythm",
  },
  {
    title: "Helpdesk applications",
    status: "locked",
    note: "Apply with proof attached",
  },
  {
    title: "First IT job",
    status: "locked",
    note: "Convert applications into reps",
  },
  {
    title: "Practical cybersecurity experience",
    status: "future",
    note: "Labs, writeups, fundamentals",
  },
  {
    title: "SOC path",
    status: "future",
    note: "Build toward analyst work",
  },
] as const

const sprintTasks = [
  "Finish the Core 2 troubleshooting block",
  "Review weak objectives with Anki",
  "Write one clean study note from practice questions",
]

const learningArsenal = [
  {
    category: "Cyber Ranges",
    resources: [
      {
        name: "Hack The Box",
        category: "Cyber Range",
        purpose: "Practical cybersecurity labs",
        whenToUse: "After Core 2 study block, not during exam crunch",
        priority: "secondary",
        status: "available",
        link: "Link placeholder",
      },
      {
        name: "TryHackMe",
        category: "Cyber Range",
        purpose: "Structured beginner-friendly cyber paths",
        whenToUse: "SOC path practice after daily certification work",
        priority: "secondary",
        status: "available",
        link: "Link placeholder",
      },
      {
        name: "Skool Cyber Range",
        category: "Cyber Range",
        purpose: "Guided cyber practice and community lab work",
        whenToUse: "Only when it supports the current weekly objective",
        priority: "later",
        status: "parked",
        link: "Link placeholder",
      },
      {
        name: "OverTheWire",
        category: "Cyber Range",
        purpose: "Linux fundamentals through small security puzzles",
        whenToUse: "Short practice blocks after certification priorities",
        priority: "secondary",
        status: "available",
        link: "Link placeholder",
      },
    ],
  },
  {
    category: "Certification Courses",
    resources: [
      {
        name: "Udemy CompTIA A+ Core 2",
        category: "Certification Course",
        purpose: "Main certification study source",
        whenToUse: "Daily Core 2 study block",
        priority: "primary",
        status: "active",
        link: "Link placeholder",
      },
      {
        name: "Udemy Network+",
        category: "Certification Course",
        purpose: "Networking foundation after A+ momentum",
        whenToUse: "After Core 2, when networking becomes the active step",
        priority: "later",
        status: "parked",
        link: "Link placeholder",
      },
      {
        name: "Udemy Security+",
        category: "Certification Course",
        purpose: "Security fundamentals for the SOC path",
        whenToUse: "After helpdesk foundations and practical exposure",
        priority: "later",
        status: "parked",
        link: "Link placeholder",
      },
      {
        name: "Microsoft SC-900 resources",
        category: "Certification Course",
        purpose: "Security, compliance, and identity vocabulary",
        whenToUse: "Light reference after Core 2 work is complete",
        priority: "secondary",
        status: "available",
        link: "Link placeholder",
      },
    ],
  },
  {
    category: "Documentation / Notes",
    resources: [
      {
        name: "Obsidian notes",
        category: "Documentation",
        purpose: "Capture study notes and lab decisions",
        whenToUse: "During review blocks, not as a redesign project",
        priority: "primary",
        status: "active",
        link: "Link placeholder",
      },
      {
        name: "Anki flashcards",
        category: "Documentation",
        purpose: "Retention for exam facts and command recall",
        whenToUse: "Daily review, capped and intentional",
        priority: "primary",
        status: "active",
        link: "Link placeholder",
      },
      {
        name: "Personal lab documentation",
        category: "Documentation",
        purpose: "Evidence of practical work and troubleshooting",
        whenToUse: "After each focused lab session",
        priority: "primary",
        status: "available",
        link: "Link placeholder",
      },
      {
        name: "GitHub project READMEs",
        category: "Documentation",
        purpose: "Public proof of completed practical work",
        whenToUse: "When a lab is finished enough to explain cleanly",
        priority: "secondary",
        status: "available",
        link: "Link placeholder",
      },
    ],
  },
  {
    category: "Practical Labs",
    resources: [
      {
        name: "Active Directory Homelab",
        category: "Practical Lab",
        purpose: "Hands-on identity and Windows administration practice",
        whenToUse: "After Core 2 study blocks or during the AD step",
        priority: "secondary",
        status: "available",
        link: "Link placeholder",
      },
      {
        name: "Wazuh SOC Lab",
        category: "Practical Lab",
        purpose: "Blue-team monitoring and alert triage practice",
        whenToUse: "Later, once practical cybersecurity becomes active",
        priority: "later",
        status: "parked",
        link: "Link placeholder",
      },
      {
        name: "Windows Event Logs",
        category: "Practical Lab",
        purpose: "Read real system evidence with less guesswork",
        whenToUse: "Short lab blocks after Windows admin fundamentals",
        priority: "secondary",
        status: "available",
        link: "Link placeholder",
      },
      {
        name: "Wireshark practice",
        category: "Practical Lab",
        purpose: "Packet visibility for networking and security basics",
        whenToUse: "After Network+ foundations or targeted review",
        priority: "later",
        status: "parked",
        link: "Link placeholder",
      },
      {
        name: "Sysmon basics",
        category: "Practical Lab",
        purpose: "Understand endpoint telemetry for SOC work",
        whenToUse: "When SOC path practice becomes the active phase",
        priority: "later",
        status: "parked",
        link: "Link placeholder",
      },
    ],
  },
  {
    category: "Career Resources",
    resources: [
      {
        name: "CV checklist",
        category: "Career Resource",
        purpose: "Make applications clear, relevant, and complete",
        whenToUse: "When CV + LinkedIn becomes the active roadmap step",
        priority: "secondary",
        status: "available",
        link: "Link placeholder",
      },
      {
        name: "LinkedIn profile",
        category: "Career Resource",
        purpose: "Show the Main Path and practical proof publicly",
        whenToUse: "After the CV checklist has a clean draft",
        priority: "secondary",
        status: "available",
        link: "Link placeholder",
      },
      {
        name: "Helpdesk job board",
        category: "Career Resource",
        purpose: "Find entry IT roles aligned with the first job step",
        whenToUse: "Only when applications are the active focus",
        priority: "later",
        status: "parked",
        link: "Link placeholder",
      },
      {
        name: "Interview questions",
        category: "Career Resource",
        purpose: "Prepare for helpdesk and junior IT conversations",
        whenToUse: "After applications start producing responses",
        priority: "later",
        status: "parked",
        link: "Link placeholder",
      },
      {
        name: "Polish IT market notes",
        category: "Career Resource",
        purpose: "Keep local job-search context grounded",
        whenToUse: "Weekly review only, not during daily study blocks",
        priority: "secondary",
        status: "available",
        link: "Link placeholder",
      },
    ],
  },
] as const

const topTasks = [
  { task: "Core 2 practice set", category: "Exam" },
  { task: "Document two missed concepts", category: "Notes" },
  { task: "Review yesterday's weak cards", category: "Recall" },
]

const allowedActivities = [
  "Anki review",
  "20 min walk",
  "clean desk",
  "update one note",
  "gym",
]

const parkingLot = [
  {
    title: "Poker analysis app",
    category: "Product idea",
    reason: "Interesting, but it does not move Core 2 or job search forward this sprint.",
    reviewDate: "After 7-day sprint",
  },
  {
    title: "Personal portfolio redesign",
    category: "Career asset",
    reason: "Useful later, parked until CV and LinkedIn are the active step.",
    reviewDate: "After AD docs",
  },
  {
    title: "Fishing website expansion",
    category: "Business",
    reason: "Requires creative scope and content decisions outside the Main Path.",
    reviewDate: "Next monthly review",
  },
  {
    title: "Lucid dreaming journal",
    category: "Personal system",
    reason: "Low urgency and likely to become a new tracking project.",
    reviewDate: "When sprint closes",
  },
]

const rules = [
  "Finish before expanding.",
  "Main Path first.",
  "No new projects during active sprint.",
  "Ideas go to Parking Lot.",
  "Focus beats novelty.",
]

const wins = [
  "Created the Main Thread project shell.",
  "Installed the base UI components.",
  "Defined the seven-step Main Path.",
  "Separated active work from parked ideas.",
]

const statusStyles = {
  active: {
    label: "active",
    dot: "bg-[#2f6f5f]",
    badge: "border-[#2f6f5f]/20 bg-[#e8f1ed] text-[#1f584b]",
    line: "bg-[#2f6f5f]",
    icon: Check,
  },
  next: {
    label: "next",
    dot: "bg-[#a66a2a]",
    badge: "border-[#a66a2a]/20 bg-[#f5eadb] text-[#7b4d20]",
    line: "bg-[#d8b98e]",
    icon: Clock,
  },
  locked: {
    label: "locked",
    dot: "bg-[#748092]",
    badge: "border-[#748092]/20 bg-[#eef0f3] text-[#536071]",
    line: "bg-[#d7dce2]",
    icon: Lock,
  },
  future: {
    label: "future",
    dot: "bg-[#8b929a]",
    badge: "border-[#8b929a]/20 bg-[#f3f4f5] text-[#626972]",
    line: "bg-[#e3e5e8]",
    icon: Circle,
  },
} as const

const priorityStyles = {
  primary: {
    label: "Primary",
    card: "border-[#2f6f5f]/35 bg-[#fbfffc] shadow-[0_14px_34px_rgba(47,111,95,0.1)]",
    marker: "bg-[#2f6f5f]",
    badge: "border-[#2f6f5f]/20 bg-[#e8f1ed] text-[#1f584b]",
  },
  secondary: {
    label: "Secondary",
    card: "border-[#d9d1c4] bg-white/68",
    marker: "bg-[#9b7250]",
    badge: "border-[#d3c7b7] bg-[#f8efe3] text-[#805b36]",
  },
  later: {
    label: "Later",
    card: "border-[#dfe1e4] bg-[#f7f8f8]/72 opacity-80",
    marker: "bg-[#9aa1aa]",
    badge: "border-[#d8dce1] bg-[#eef0f3] text-[#687386]",
  },
} as const

const resourceStatusStyles = {
  active: "border-[#23324a]/15 bg-[#23324a] text-white",
  available: "border-[#8e9a8e]/20 bg-[#edf2ed] text-[#4f654f]",
  parked: "border-[#b8bdc5]/30 bg-[#f1f2f4] text-[#687386]",
} as const

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9b7250]">
        {eyebrow}
      </p>
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight text-[#172235]">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-sm leading-6 text-[#647083]">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  )
}

function ShellSection({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={cn(
        "rounded-[8px] border border-[#d9d1c4]/80 bg-white/72 p-5 shadow-[0_18px_55px_rgba(43,52,69,0.08)] backdrop-blur md:p-6",
        className
      )}
    >
      {children}
    </section>
  )
}

function LearningResourceCard({
  resource,
}: {
  resource: (typeof learningArsenal)[number]["resources"][number]
}) {
  const priority = priorityStyles[resource.priority]

  return (
    <div
      className={cn(
        "rounded-[8px] border p-4 transition-colors",
        priority.card
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className={cn("h-2 w-2 rounded-full", priority.marker)} />
            <h4 className="text-sm font-semibold text-[#172235]">
              {resource.name}
            </h4>
          </div>
          <p className="text-xs font-medium text-[#7a8495]">
            Category: {resource.category}
          </p>
        </div>
        <Badge className={cn("border", resourceStatusStyles[resource.status])}>
          {resource.status}
        </Badge>
      </div>

      <div className="mt-4 space-y-3 text-xs leading-5 text-[#5d6a7d]">
        <p>
          <span className="font-semibold text-[#344055]">Purpose:</span>{" "}
          {resource.purpose}
        </p>
        <p>
          <span className="font-semibold text-[#344055]">When to use:</span>{" "}
          {resource.whenToUse}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6ded2] pt-3">
        <Badge className={cn("border", priority.badge)}>
          Priority: {priority.label}
        </Badge>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#7a8495]">
          {resource.link}
          <ExternalLink className="size-3" />
        </span>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f0e8] text-[#172235]">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.9),transparent_34%),linear-gradient(135deg,rgba(238,226,211,0.78),rgba(246,240,232,0.35)_42%,rgba(232,236,236,0.62))]" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
        <header className="overflow-hidden rounded-[8px] border border-[#d9d1c4] bg-[#fffaf4]/86 shadow-[0_20px_70px_rgba(32,39,52,0.12)]">
          <div className="grid gap-8 p-6 md:grid-cols-[1fr_340px] md:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-10">
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  <Badge className="border-[#23324a]/10 bg-[#23324a] text-white">
                    Current mode: A+ Core 2
                  </Badge>
                  <Badge className="border-[#b27b3f]/20 bg-[#f1dfc6] text-[#7b4d20]">
                    Sprint: 7 days
                  </Badge>
                  <Badge className="border-[#2f6f5f]/20 bg-[#e3eee9] text-[#1f584b]">
                    Rule: Main Path first
                  </Badge>
                </div>
                <div className="max-w-3xl space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9b7250]">
                    Personal command center
                  </p>
                  <h1 className="text-5xl font-semibold tracking-tight text-[#111b2c] sm:text-6xl lg:text-7xl">
                    Main Thread
                  </h1>
                  <p className="max-w-2xl text-lg leading-8 text-[#5e6878]">
                    One path. Side ideas parked. Daily execution only.
                  </p>
                </div>
              </div>
              <div className="grid gap-3 text-sm text-[#596578] sm:grid-cols-3">
                <div className="rounded-[8px] border border-[#e0d8cc] bg-white/64 p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#9b7250]">
                    Active step
                  </p>
                  <p className="mt-2 font-semibold text-[#172235]">Core 2 prep</p>
                </div>
                <div className="rounded-[8px] border border-[#e0d8cc] bg-white/64 p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#9b7250]">
                    Sprint load
                  </p>
                  <p className="mt-2 font-semibold text-[#172235]">3 tasks max</p>
                </div>
                <div className="rounded-[8px] border border-[#e0d8cc] bg-white/64 p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#9b7250]">
                    Review
                  </p>
                  <p className="mt-2 font-semibold text-[#172235]">Weekly gate</p>
                </div>
              </div>
            </div>

            <div className="flex min-h-[280px] flex-col justify-between rounded-[8px] border border-[#d8cfbf] bg-[#172235] p-5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <div className="flex items-center justify-between">
                <div className="flex size-11 items-center justify-center rounded-[8px] bg-white/10">
                  <MapPinned className="size-5" />
                </div>
                <Badge className="border-white/10 bg-white/10 text-white">
                  Live focus
                </Badge>
              </div>
              <div className="space-y-5">
                <div>
                  <p className="text-sm text-white/60">Decision filter</p>
                  <p className="mt-2 text-3xl font-semibold leading-tight">
                    Main Path gets first claim on attention.
                  </p>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/12">
                  <div className="h-full w-[42%] rounded-full bg-[#d8a05f]" />
                </div>
                <p className="text-sm leading-6 text-white/68">
                  Static foundation only. The data shown here is placeholder
                  scaffolding for the future workflow.
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid gap-7 lg:grid-cols-[1.35fr_0.65fr]">
          <ShellSection className="space-y-6">
            <SectionHeading
              eyebrow="Main path"
              title="Visual roadmap"
              description="A single ordered route from Core 2 toward SOC work. Later steps stay visible, but not available for attention yet."
            />
            <div className="grid gap-3">
              {roadmapSteps.map((step, index) => {
                const styles = statusStyles[step.status]
                const StatusIcon = styles.icon

                return (
                  <div
                    key={step.title}
                    className="grid gap-3 rounded-[8px] border border-[#e2d9cc] bg-[#fffdf9]/74 p-4 sm:grid-cols-[48px_1fr_auto] sm:items-center"
                  >
                    <div className="relative flex items-center gap-3 sm:block">
                      <div
                        className={cn(
                          "flex size-10 items-center justify-center rounded-[8px] text-white",
                          styles.dot
                        )}
                      >
                        <StatusIcon className="size-4" />
                      </div>
                      {index < roadmapSteps.length - 1 ? (
                        <span
                          className={cn(
                            "absolute left-5 top-10 hidden h-8 w-px sm:block",
                            styles.line
                          )}
                        />
                      ) : null}
                      <span className="text-sm font-semibold text-[#687386] sm:hidden">
                        Step {index + 1}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9b7250]">
                        Step {index + 1}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold text-[#172235]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-[#667184]">
                        {step.note}
                      </p>
                    </div>
                    <Badge className={cn("border", styles.badge)}>
                      {styles.label}
                    </Badge>
                  </div>
                )
              })}
            </div>
          </ShellSection>

          <div className="grid gap-7">
            <ShellSection className="space-y-6">
              <SectionHeading
                eyebrow="Current sprint"
                title="7-day execution"
                description="Goal: pass through the next Core 2 study block with clean recall notes."
              />
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#344055]">Sprint progress</span>
                  <span className="text-[#697487]">42%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-[#e6ded2]">
                  <div className="h-full w-[42%] rounded-full bg-[#2f6f5f]" />
                </div>
              </div>
              <ul className="space-y-3">
                {sprintTasks.map((task) => (
                  <li
                    key={task}
                    className="flex items-start gap-3 rounded-[8px] border border-[#e4dbce] bg-white/58 p-3 text-sm leading-6 text-[#4d586b]"
                  >
                    <Flag className="mt-1 size-4 shrink-0 text-[#9b7250]" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </ShellSection>
          </div>
        </div>

        <ShellSection className="space-y-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-start">
            <SectionHeading
              eyebrow="Learning Arsenal"
              title="Learning Arsenal"
              description="Resources that support the Main Path. Use them deliberately, not impulsively."
            />
            <div className="rounded-[8px] border border-[#d7ccbd] bg-[#fbf6ef]/72 px-4 py-3 text-sm leading-6 text-[#5f6a7c]">
              <div className="flex items-center gap-2 font-semibold text-[#344055]">
                <BookOpen className="size-4 text-[#9b7250]" />
                Main Path support only
              </div>
              <p className="mt-1 text-xs text-[#758196]">
                Tools, not rabbit holes. Pick the resource that serves the active
                step.
              </p>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {learningArsenal.map((group) => (
              <div
                key={group.category}
                className="rounded-[8px] border border-[#e0d8cc] bg-[#fffdf9]/58 p-4"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-[#172235]">
                    {group.category}
                  </h3>
                  <Badge
                    variant="outline"
                    className="border-[#d3c7b7] bg-white/70 text-[#805b36]"
                  >
                    {group.resources.length} resources
                  </Badge>
                </div>
                <div className="grid gap-3">
                  {group.resources.map((resource) => (
                    <LearningResourceCard
                      key={resource.name}
                      resource={resource}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ShellSection>

        <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr]">
          <ShellSection className="space-y-6">
            <SectionHeading
              eyebrow="Today"
              title="Today's Top 3"
              description="Exactly three slots. Enough to execute, not enough to hide."
            />
            <div className="space-y-3">
              {topTasks.map((item, index) => (
                <div
                  key={item.task}
                  className="flex items-center gap-4 rounded-[8px] border border-[#e0d8cc] bg-[#fffdf9]/70 p-4"
                >
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-[6px] border border-[#9ba7b8] bg-white shadow-sm">
                    {index === 0 ? <Check className="size-4 text-[#2f6f5f]" /> : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-[#172235]">{item.task}</p>
                    <p className="mt-1 text-xs text-[#728094]">Static task slot</p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-[#d3c7b7] bg-[#f8efe3] text-[#805b36]"
                  >
                    {item.category}
                  </Badge>
                </div>
              ))}
            </div>
          </ShellSection>

          <ShellSection className="space-y-6">
            <SectionHeading
              eyebrow="Meantime"
              title="Allowed in the meantime"
              description="Small, low-risk actions that can support energy without turning into new projects."
            />
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {allowedActivities.map((activity) => (
                <div
                  key={activity}
                  className="rounded-[8px] border border-dashed border-[#d7ccbd] bg-[#fbf6ef]/62 px-4 py-3 text-sm font-medium text-[#5f6a7c]"
                >
                  {activity}
                </div>
              ))}
            </div>
          </ShellSection>
        </div>

        <section className="space-y-6">
          <SectionHeading
            eyebrow="Parking lot"
            title="Side ideas not active now"
            description="Nothing is lost. It is simply removed from the sprint so the Main Path keeps breathing room."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {parkingLot.map((idea) => (
              <Card
                key={idea.title}
                className="rounded-[8px] border-[#d9d1c4] bg-white/72 shadow-[0_16px_45px_rgba(43,52,69,0.07)]"
              >
                <CardHeader>
                  <div className="mb-2 flex size-9 items-center justify-center rounded-[8px] bg-[#eef0f3] text-[#536071]">
                    <ParkingSquare className="size-4" />
                  </div>
                  <CardTitle className="text-[#172235]">{idea.title}</CardTitle>
                  <CardDescription>{idea.category}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-6 text-[#627083]">{idea.reason}</p>
                  <div className="rounded-[8px] bg-[#f7efe5] px-3 py-2 text-xs font-medium text-[#805b36]">
                    Review: {idea.reviewDate}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <ShellSection className="space-y-5">
          <SectionHeading
            eyebrow="Decision gate"
            title="Does this directly support the Main Path?"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <Button className="h-11 justify-between bg-[#23324a] px-4 text-white hover:bg-[#23324a]">
              Yes -&gt; Sprint
              <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              className="h-11 justify-between border-[#d5cbbb] bg-white/62 px-4 text-[#23324a] hover:bg-white/80"
            >
              No -&gt; Parking Lot
              <ParkingSquare className="size-4" />
            </Button>
          </div>
        </ShellSection>

        <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">
          <ShellSection className="space-y-6">
            <SectionHeading eyebrow="Rules" title="Operating constraints" />
            <ul className="space-y-3">
              {rules.map((rule) => (
                <li key={rule} className="flex items-start gap-3 text-sm text-[#4f5c70]">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#2f6f5f]" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </ShellSection>

          <ShellSection className="space-y-6">
            <SectionHeading
              eyebrow="Progress log"
              title="Recent wins"
              description="A quiet record of evidence that the system is moving."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {wins.map((win) => (
                <div
                  key={win}
                  className="flex items-start gap-3 rounded-[8px] border border-[#e1d8cb] bg-white/60 p-4 text-sm leading-6 text-[#526075]"
                >
                  <Target className="mt-1 size-4 shrink-0 text-[#9b7250]" />
                  <span>{win}</span>
                </div>
              ))}
            </div>
          </ShellSection>
        </div>
      </div>
    </main>
  )
}
