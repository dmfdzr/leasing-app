import Link from "next/link"
import { Landmark } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { NavLink } from "./nav-link"
import { ThemeToggle } from "./theme-toggle"

export function AppShell({ children }: { children: React.ReactNode }) {
  const isDemo = process.env.DATA_SOURCE !== "prisma"
  return (
    <div className="min-h-svh">
      <header className="border-b bg-background/95">
        <div className="mx-auto flex min-h-16 w-full max-w-[100vw] items-center justify-between gap-2 overflow-hidden px-4 md:max-w-7xl md:gap-4 md:px-6">
          <Link
            href="/contracts"
            className="flex items-center gap-3 rounded-lg focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_8px_18px_-12px_var(--primary)]">
              <Landmark className="size-4.5" aria-hidden="true" />
            </span>
            <span className="leading-none">
              <span className="block text-sm font-bold tracking-[-0.02em]">
                IMS Finance
              </span>
              <span className="mt-1 hidden text-[0.68rem] font-medium tracking-[0.12em] text-muted-foreground uppercase sm:block">
                Leasing ledger
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            {isDemo ? (
              <Badge variant="warning" className="hidden sm:inline-flex">
                Data demo
              </Badge>
            ) : null}
            <nav
              aria-label="Navigasi utama"
              className="flex items-center gap-1"
            >
              <NavLink href="/contracts">Kontrak</NavLink>
              <NavLink href="/reports">Laporan</NavLink>
            </nav>
            {/* #6 FIX: dark mode toggle */}
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[100vw] min-w-0 overflow-x-clip px-4 py-7 md:max-w-7xl md:px-6 md:py-10">
        {children}
      </main>
      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-[100vw] items-center justify-between gap-4 px-4 py-4 text-xs text-muted-foreground md:max-w-7xl md:px-6">
          <span>© {new Date().getFullYear()} IMS Finance</span>
          <span className="hidden sm:block">
            Tekan{" "}
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.7rem] font-medium">
              D
            </kbd>
            {" "}untuk ganti tema
          </span>
        </div>
      </footer>
    </div>
  )
}
