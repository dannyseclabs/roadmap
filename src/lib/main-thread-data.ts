export type RoadmapStatus = "active" | "next" | "locked" | "future"
export type Priority = "primary" | "secondary" | "later"
export type ResourceStatus = "active" | "available" | "parked"

export const overview = {
  mode: "A+ Core 2",
  sprint: "7 days",
  rule: "Main Path first",
  progress: 42,
  activeStep: "CompTIA A+ Core 2",
  sprintGoal: "Pass through the next Core 2 study block with clean recall notes.",
}

export const roadmapSteps = [
  {
    title: "CompTIA A+ Core 2",
    status: "active",
    note: "Current certification focus.",
  },
  {
    title: "Active Directory documentation",
    status: "next",
    note: "Turn practical work into clear evidence.",
  },
  {
    title: "CV + LinkedIn",
    status: "locked",
    note: "Unlock when the Core 2 rhythm is stable.",
  },
  {
    title: "Helpdesk applications",
    status: "locked",
    note: "Apply with proof attached, not vague interest.",
  },
  {
    title: "First IT job",
    status: "locked",
    note: "Convert applications and interviews into repetitions.",
  },
  {
    title: "Practical cybersecurity experience",
    status: "future",
    note: "Labs, writeups, fundamentals.",
  },
  {
    title: "SOC path",
    status: "future",
    note: "Build toward analyst work after the foundations are real.",
  },
] as const satisfies ReadonlyArray<{
  title: string
  status: RoadmapStatus
  note: string
}>

export const sprintTasks = [
  "Finish the Core 2 troubleshooting block",
  "Review weak objectives with Anki",
  "Write one clean study note from practice questions",
]

export const topTasks = [
  { task: "Core 2 practice set", category: "Exam" },
  { task: "Document two missed concepts", category: "Notes" },
  { task: "Review yesterday's weak cards", category: "Recall" },
]

export const allowedActivities = [
  "Anki review",
  "20 min walk",
  "Clean desk",
  "Update one note",
  "Gym",
]

export const parkingLot = [
  {
    title: "Poker analysis app",
    category: "Product idea",
    reason: "Interesting, but it does not move Core 2 or the job path forward this sprint.",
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
    reason: "Requires creative scope outside the Main Path.",
    reviewDate: "Next monthly review",
  },
  {
    title: "Lucid dreaming journal",
    category: "Personal system",
    reason: "Low urgency and likely to become a new tracking project.",
    reviewDate: "When sprint closes",
  },
]

export const learningCategories = [
  {
    category: "Cyber Ranges",
    resources: [
      {
        name: "Hack The Box",
        purpose: "Practical cybersecurity labs",
        whenToUse: "After Core 2 study block, not during exam crunch",
        priority: "secondary",
        status: "available",
      },
      {
        name: "TryHackMe",
        purpose: "Structured beginner-friendly cyber paths",
        whenToUse: "SOC path practice after daily certification work",
        priority: "secondary",
        status: "available",
      },
      {
        name: "Skool Cyber Range",
        purpose: "Guided cyber practice and community lab work",
        whenToUse: "Only when it supports the current weekly objective",
        priority: "later",
        status: "parked",
      },
      {
        name: "OverTheWire",
        purpose: "Linux fundamentals through small security puzzles",
        whenToUse: "Short practice blocks after certification priorities",
        priority: "secondary",
        status: "available",
      },
    ],
  },
  {
    category: "Certification Courses",
    resources: [
      {
        name: "Udemy CompTIA A+ Core 2",
        purpose: "Main certification study source",
        whenToUse: "Daily Core 2 study block",
        priority: "primary",
        status: "active",
      },
      {
        name: "Udemy Network+",
        purpose: "Networking foundation after A+ momentum",
        whenToUse: "After Core 2, when networking becomes active",
        priority: "later",
        status: "parked",
      },
      {
        name: "Udemy Security+",
        purpose: "Security fundamentals for the SOC path",
        whenToUse: "After helpdesk foundations and practical exposure",
        priority: "later",
        status: "parked",
      },
      {
        name: "Microsoft SC-900 resources",
        purpose: "Security, compliance, and identity vocabulary",
        whenToUse: "Light reference after Core 2 work is complete",
        priority: "secondary",
        status: "available",
      },
    ],
  },
  {
    category: "Documentation / Notes",
    resources: [
      {
        name: "Obsidian notes",
        purpose: "Capture study notes and lab decisions",
        whenToUse: "During review blocks, not as a redesign project",
        priority: "primary",
        status: "active",
      },
      {
        name: "Anki flashcards",
        purpose: "Retention for exam facts and command recall",
        whenToUse: "Daily review, capped and intentional",
        priority: "primary",
        status: "active",
      },
      {
        name: "Personal lab documentation",
        purpose: "Evidence of practical work and troubleshooting",
        whenToUse: "After each focused lab session",
        priority: "primary",
        status: "available",
      },
      {
        name: "GitHub project READMEs",
        purpose: "Public proof of completed practical work",
        whenToUse: "When a lab is finished enough to explain cleanly",
        priority: "secondary",
        status: "available",
      },
    ],
  },
  {
    category: "Practical Labs",
    resources: [
      {
        name: "Active Directory Homelab",
        purpose: "Hands-on identity and Windows administration practice",
        whenToUse: "After Core 2 study blocks or during the AD step",
        priority: "secondary",
        status: "available",
      },
      {
        name: "Wazuh SOC Lab",
        purpose: "Blue-team monitoring and alert triage practice",
        whenToUse: "Later, once practical cybersecurity becomes active",
        priority: "later",
        status: "parked",
      },
      {
        name: "Windows Event Logs",
        purpose: "Read real system evidence with less guesswork",
        whenToUse: "Short lab blocks after Windows admin fundamentals",
        priority: "secondary",
        status: "available",
      },
      {
        name: "Wireshark practice",
        purpose: "Packet visibility for networking and security basics",
        whenToUse: "After Network+ foundations or targeted review",
        priority: "later",
        status: "parked",
      },
      {
        name: "Sysmon basics",
        purpose: "Understand endpoint telemetry for SOC work",
        whenToUse: "When SOC path practice becomes active",
        priority: "later",
        status: "parked",
      },
    ],
  },
  {
    category: "Career Resources",
    resources: [
      {
        name: "CV checklist",
        purpose: "Make applications clear, relevant, and complete",
        whenToUse: "When CV + LinkedIn becomes the active roadmap step",
        priority: "secondary",
        status: "available",
      },
      {
        name: "LinkedIn profile",
        purpose: "Show the Main Path and practical proof publicly",
        whenToUse: "After the CV checklist has a clean draft",
        priority: "secondary",
        status: "available",
      },
      {
        name: "Helpdesk job board",
        purpose: "Find entry IT roles aligned with the first job step",
        whenToUse: "Only when applications are the active focus",
        priority: "later",
        status: "parked",
      },
      {
        name: "Interview questions",
        purpose: "Prepare for helpdesk and junior IT conversations",
        whenToUse: "After applications start producing responses",
        priority: "later",
        status: "parked",
      },
      {
        name: "Polish IT market notes",
        purpose: "Keep local job-search context grounded",
        whenToUse: "Weekly review only, not during daily study blocks",
        priority: "secondary",
        status: "available",
      },
    ],
  },
] as const satisfies ReadonlyArray<{
  category: string
  resources: ReadonlyArray<{
    name: string
    purpose: string
    whenToUse: string
    priority: Priority
    status: ResourceStatus
  }>
}>

export const rules = [
  {
    group: "Operating Constraints",
    items: [
      "Finish before expanding.",
      "Main Path first.",
      "Ideas go to Parking Lot.",
    ],
  },
  {
    group: "Anti-Chaos Rules",
    items: [
      "No new projects during active sprint.",
      "Focus beats novelty.",
      "Resources are tools, not rabbit holes.",
    ],
  },
]

export const wins = [
  "Created the Main Thread project shell.",
  "Installed the base UI components.",
  "Defined the seven-step Main Path.",
  "Separated active work from parked ideas.",
]

export const reviewQuestions = [
  "What moved the Main Path forward?",
  "What distracted me?",
  "What should stay parked?",
]
