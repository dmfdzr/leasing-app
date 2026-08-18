import type { Metadata } from "next"

import "./globals.css"
import { AppShell } from "@/components/app-shell"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = {
  title: { default: "IMS Finance", template: "%s · IMS Finance" },
  description:
    "Pengelolaan kontrak, angsuran, pembayaran, dan laporan leasing.",
}
const designContract = `<!--
THESIS: IMS Finance behaves like a living contract ledger, refusing the interchangeable metric-card dashboard.
OWN-WORLD: Mineral white, forest ink, disciplined maroon actions, fine ledger rules, 14px corners, and tabular financial numerals.
STORY: An administrator identifies a contract, traces its calculation, acts on its schedule, and verifies reports without losing context.
FIRST VIEWPORT: A quiet navigation bar opens to a ledger heading; contract detail places a narrow identity spine beside a wide financial schedule and keeps the primary action at the working edge.
FORM: Contract Ledger, selected structure A, seed 761d3d8f.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        <template dangerouslySetInnerHTML={{ __html: designContract }} />
        <ThemeProvider defaultTheme="light" enableSystem={false}>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  )
}
