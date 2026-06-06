import Link from "next/link"
import {
  BookOpen,
  ClipboardCheck,
  Home,
  ListChecks,
  Map,
  ParkingSquare,
  Scale,
  ShieldCheck,
} from "lucide-react"

import { cn } from "@/lib/utils"

export type AppSection =
  | "dashboard"
  | "main-path"
  | "today"
  | "parking-lot"
  | "resources"
  | "review"
  | "rules"

const navItems = [
  { id: "dashboard", label: "Dashboard", href: "/", icon: Home },
  { id: "main-path", label: "Main Path", href: "/main-path", icon: Map },
  { id: "today", label: "Today", href: "/today", icon: ListChecks },
  {
    id: "parking-lot",
    label: "Parking Lot",
    href: "/parking-lot",
    icon: ParkingSquare,
  },
  { id: "resources", label: "Resources", href: "/resources", icon: BookOpen },
  { id: "review", label: "Review", href: "/review", icon: ClipboardCheck },
  { id: "rules", label: "Rules", href: "/rules", icon: Scale },
] as const

export function AppShell({
  current,
  children,
}: {
  current: AppSection
  children: React.ReactNode
}) {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-[#f5efe6] text-[#101b2d]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#101b2d] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip To Main Content
      </a>

      <div className="mx-auto grid min-h-dvh w-full max-w-[1520px] lg:grid-cols-[264px_1fr]">
        <aside className="hidden border-r border-[#ded6ca] bg-[#fffaf3]/86 lg:block">
          <div className="sticky top-0 flex h-dvh flex-col px-5 py-6">
            <BrandBlock />
            <nav className="mt-8 flex flex-1 flex-col gap-1" aria-label="Primary">
              {navItems.map((item) => (
                <NavLink key={item.id} item={item} active={current === item.id} />
              ))}
            </nav>
            <div className="rounded-lg border border-[#ded6ca] bg-white/68 p-4 text-xs leading-5 text-[#657386]">
              <p className="font-semibold text-[#1d2b40]">Current Operating Rule</p>
              <p className="mt-1">Main Path first. Everything else waits its turn.</p>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-col">
          <header className="sticky top-0 z-20 border-b border-[#ded6ca] bg-[#fffaf3]/92 px-4 py-3 backdrop-blur lg:hidden">
            <div className="flex items-center justify-between gap-3">
              <BrandBlock compact />
              <details className="group relative">
                <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-md border border-[#d6cdbf] bg-white px-3 text-sm font-medium text-[#1d2b40] outline-none transition-colors hover:bg-[#f8f2ea] focus-visible:ring-2 focus-visible:ring-[#24473f]/35 [&::-webkit-details-marker]:hidden">
                  Menu
                </summary>
                <nav
                  className="absolute right-0 mt-2 grid w-56 gap-1 rounded-lg border border-[#ded6ca] bg-[#fffaf3] p-2 shadow-[0_18px_50px_rgba(28,38,55,0.14)]"
                  aria-label="Mobile"
                >
                  {navItems.map((item) => (
                    <NavLink
                      key={item.id}
                      item={item}
                      active={current === item.id}
                      compact
                    />
                  ))}
                </nav>
              </details>
            </div>
          </header>

          <main id="main-content" className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:px-10 lg:py-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

function BrandBlock({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-lg bg-[#24473f] text-white",
          compact ? "size-10" : "size-11"
        )}
      >
        <ShieldCheck className="size-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-[#101b2d]">Main Thread</p>
        <p className="truncate text-xs text-[#657386]">Private focus OS</p>
      </div>
    </div>
  )
}

function NavLink({
  item,
  active,
  compact = false,
}: {
  item: (typeof navItems)[number]
  active: boolean
  compact?: boolean
}) {
  const Icon = item.icon

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#24473f]/35",
        active
          ? "bg-[#24473f] text-white shadow-sm"
          : "text-[#526174] hover:bg-[#f2eadf] hover:text-[#172235]",
        compact && "min-h-10"
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
      <span>{item.label}</span>
    </Link>
  )
}
