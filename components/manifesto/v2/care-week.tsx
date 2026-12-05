"use client"

import { m as motion } from "motion/react"
import {
  Check,
  CloudRain,
  Droplets,
  Flame,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { CardHeading } from "@/components/shared/ledger"

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

type Mark = "care" | "crisis" | "none"
type Row = { label: string; icon: LucideIcon; tone: string; marks: Mark[] }

// The skincare comparison, drawn (docs/xolace.md §4). Skin gets a little care every day. The mind usually gets
// none until the week has piled up and it's already bad. With Xolace it gets the skin treatment: a few minutes,
// most days (one day left open on purpose: "most days", not every day).
const ROWS: Row[] = [
  {
    label: "Skin",
    icon: Droplets,
    tone: "text-accent",
    marks: ["care", "care", "care", "care", "care", "care", "care"],
  },
  {
    label: "Your mind, usually",
    icon: CloudRain,
    tone: "text-muted-foreground",
    marks: ["none", "none", "none", "none", "none", "none", "crisis"],
  },
  {
    label: "With Xolace",
    icon: Flame,
    tone: "text-primary",
    marks: ["care", "care", "care", "none", "care", "care", "care"],
  },
]

const markLabel: Record<Mark, string> = {
  care: "a few minutes of care",
  crisis: "dealt with only once it's bad",
  none: "nothing",
}

export function CareWeek() {
  return (
    <figure className="rounded-2xl border border-border/60 bg-xo-surface-lowest p-6 md:p-8 lg:p-12">
      <figcaption>
        <CardHeading as="p">
          Skin gets a few minutes every day. The mind waits until it&apos;s bad.
        </CardHeading>
      </figcaption>
      <div className="mt-8 flex flex-col gap-6 md:mt-10">
        <div className="hidden grid-cols-[11rem_repeat(7,minmax(0,1fr))] gap-4 md:grid">
          <span />
          {DAYS.map((day) => (
            <span
              key={day}
              className="text-center text-xs text-muted-foreground"
            >
              {day}
            </span>
          ))}
        </div>
        <div aria-hidden className="grid grid-cols-7 gap-1.5 md:hidden">
          {DAYS.map((day) => (
            <span
              key={day}
              className="text-center text-xs text-muted-foreground"
            >
              {day}
            </span>
          ))}
        </div>
        {ROWS.map((row, r) => (
          <WeekRow key={row.label} row={row} index={r} />
        ))}
      </div>
    </figure>
  )
}

function WeekRow({ row, index }: { row: Row; index: number }) {
  const { label, icon: Icon, tone, marks } = row
  return (
    // Phones stack each label over its days, so a hairline keeps the three rows apart; desktop reads as a table
    <div
      className={cn(
        "grid gap-3 md:grid-cols-[11rem_repeat(7,minmax(0,1fr))] md:items-center md:gap-4",
        index > 0 && "border-t border-border pt-6 md:border-0 md:pt-0"
      )}
    >
      <span className="flex items-center gap-2 text-ui font-medium text-foreground">
        <Icon aria-hidden className={cn("size-5", tone)} strokeWidth={1.5} />
        {label}
      </span>
      {/* Phones: the seven days sit in their own row under the label */}
      <ol className="grid grid-cols-7 gap-1.5 md:contents">
        {marks.map((mark, i) => (
          <li key={DAYS[i]} className="flex justify-center">
            <motion.span
              initial={mark === "none" ? false : { opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px 0px" }}
              transition={{
                duration: 0.6,
                delay: 0.2 + i * 0.12 + index * 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "grid size-9 place-items-center rounded-full md:size-11",
                mark === "none" && "border border-dashed border-border",
                mark === "care" &&
                  (index === 0
                    ? "bg-accent/15 text-foreground"
                    : "bg-primary/15 text-primary"),
                mark === "crisis" &&
                  "bg-foreground/80 text-background ring-4 ring-foreground/10"
              )}
            >
              {mark === "care" && (
                <Check aria-hidden className="size-4" strokeWidth={2} />
              )}
              {mark === "crisis" && (
                <CloudRain aria-hidden className="size-4" strokeWidth={2} />
              )}
              <span className="sr-only">
                {label}, {DAYS[i]}: {markLabel[mark]}
              </span>
            </motion.span>
          </li>
        ))}
      </ol>
    </div>
  )
}
