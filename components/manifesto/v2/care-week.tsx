"use client"

import { m as motion } from "motion/react"
import { Check, Droplets, Flame, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { CardHeading } from "@/components/shared/ledger"

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

// The skincare comparison, drawn: the same small routine for skin and for mind. The mind row leaves one day
// open on purpose ("most days", not every day).
const ROWS: { label: string; icon: LucideIcon; skipped: number[] }[] = [
  { label: "Skin", icon: Droplets, skipped: [] },
  { label: "Mind", icon: Flame, skipped: [3] },
]

export function CareWeek() {
  return (
    <figure className="rounded-2xl border border-border/60 bg-xo-surface-lowest p-6 md:p-8 lg:p-12">
      <figcaption>
        <CardHeading as="p">A few minutes, most days.</CardHeading>
      </figcaption>
      <div className="mt-8 grid grid-cols-[2.75rem_repeat(7,minmax(0,1fr))] items-center gap-x-1.5 gap-y-4 md:mt-10 md:grid-cols-[5rem_repeat(7,minmax(0,1fr))] md:gap-x-4 md:gap-y-6">
        <span />
        {DAYS.map((day) => (
          <span key={day} className="text-center text-xs text-muted-foreground">
            {day}
          </span>
        ))}
        {ROWS.map(({ label, icon: Icon, skipped }, row) => (
          <Row
            key={label}
            label={label}
            icon={Icon}
            skipped={skipped}
            row={row}
          />
        ))}
      </div>
    </figure>
  )
}

function Row({
  label,
  icon: Icon,
  skipped,
  row,
}: {
  label: string
  icon: LucideIcon
  skipped: number[]
  row: number
}) {
  return (
    <>
      <span className="flex items-center gap-2 text-ui font-medium text-foreground">
        <Icon
          aria-hidden
          className={cn("size-5", row ? "text-primary" : "text-accent")}
          strokeWidth={1.5}
        />
        <span className="hidden md:inline">{label}</span>
        <span className="sr-only md:hidden">{label}</span>
      </span>
      {DAYS.map((day, i) => {
        const off = skipped.includes(i)
        return (
          <span key={day} className="flex justify-center">
            <motion.span
              initial={off ? false : { opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px 0px" }}
              transition={{
                duration: 0.6,
                // Day by day, the mind row a beat behind the skin row
                delay: 0.2 + i * 0.15 + row * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "grid size-9 place-items-center rounded-full md:size-12",
                off
                  ? "border border-dashed border-border"
                  : row
                    ? "bg-primary/15 text-primary"
                    : "bg-accent/15 text-foreground"
              )}
            >
              {!off && (
                <Check
                  aria-hidden
                  className="size-4 md:size-5"
                  strokeWidth={2}
                />
              )}
              <span className="sr-only">
                {day}: {off ? "no check-in" : "checked in"}
              </span>
            </motion.span>
          </span>
        )
      })}
    </>
  )
}
