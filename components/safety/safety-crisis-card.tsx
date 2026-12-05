"use client"

import { ArrowUpRight, LifeBuoy, Phone } from "lucide-react"
import { CrisisLink } from "@/components/shared/crisis-lines"
import { useRegion } from "@/hooks/use-region"
import { DANGER_LINE, getCrisisTier } from "@/lib/crisis-resources"
import { cn } from "@/lib/utils"

// The region's crisis lines, first thing on the page: a card on phones, one strip from md.
// The only regional block on /safety: everything else on the page is the same everywhere.
export function SafetyCrisisCard() {
  const tier = getCrisisTier(useRegion())

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex w-full flex-col gap-3 rounded-2xl border border-accent/50 bg-accent/[0.06] p-4 md:w-auto md:flex-row md:items-center md:gap-4 md:rounded-full md:py-2 md:pr-2 md:pl-5">
        <p className="flex items-center gap-2 text-ui font-medium text-foreground">
          <LifeBuoy
            aria-hidden
            className="size-5 shrink-0 text-accent"
            strokeWidth={1.5}
          />
          Need help right now?
        </p>
        <ul className="flex flex-col gap-2 md:flex-row md:items-center">
          {tier.lines.map((line) => {
            const Icon = line.href.startsWith("http") ? ArrowUpRight : Phone
            return (
              <li
                key={line.href}
                className="flex flex-col gap-1 md:flex-row md:items-center md:gap-3"
              >
                <span className="text-ui-sm text-muted-foreground">
                  {tier.name} · {line.label}
                  {line.note && <> · {line.note}</>}
                </span>
                <CrisisLink
                  line={line}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-accent/15 px-4 text-ui font-medium text-foreground tabular-nums transition-colors hover:bg-accent/25 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none md:min-h-10"
                  )}
                >
                  <Icon
                    aria-hidden
                    className="size-4 text-accent"
                    strokeWidth={1.5}
                  />
                  {line.display}
                </CrisisLink>
              </li>
            )
          })}
        </ul>
      </div>
      <p className="text-center text-xs text-muted-foreground">{DANGER_LINE}</p>
    </div>
  )
}
