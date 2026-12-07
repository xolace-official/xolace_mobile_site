"use client"

import { m as motion } from "motion/react"
import { cn } from "@/lib/utils"
import { textStyles } from "@/components/shared/ledger"

const ease = [0.16, 1, 0.3, 1] as const

type Band = {
  from: string
  label: string
  text: string
  fill: string
  tone: string
}

// The age line: under 13 is dashed (not for Xolace), 13+ fills rose, 18+ runs rose into teal (Xolacer chat opens).
// The words sit under each band, so the line itself is decoration.
export function AgeLine({ texts }: { texts: [string, string, string] }) {
  const bands: Band[] = [
    {
      from: "Under 13",
      label: "Not for Xolace",
      text: texts[0],
      fill: "",
      tone: "text-muted-foreground",
    },
    {
      from: "13+",
      label: "Xolace",
      text: texts[1],
      fill: "bg-primary/60",
      tone: "text-primary",
    },
    {
      from: "18+",
      label: "Xolacers and letters too",
      text: texts[2],
      fill: "bg-linear-to-r from-primary/60 to-accent/70",
      tone: "text-foreground",
    },
  ]
  return (
    <div>
      <div
        aria-hidden
        className="grid h-3 grid-cols-3 overflow-hidden rounded-full md:h-4"
      >
        <span className="bg-[repeating-linear-gradient(90deg,var(--muted-foreground)_0_8px,transparent_8px_14px)] opacity-40" />
        {bands.slice(1).map((band, i) => (
          <motion.span
            key={band.from}
            className={cn("origin-left", band.fill)}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-60px 0px" }}
            transition={{ duration: 1.2, delay: 0.2 + i * 0.6, ease }}
          />
        ))}
      </div>
      {/* Phones: the three bands stack under the line; from md each sits under its own stretch of it */}
      <ul className="mt-6 flex flex-col gap-6 md:grid md:grid-cols-3 md:gap-0">
        {bands.map((band, i) => (
          <li
            key={band.from}
            className={cn(
              "flex flex-col gap-2",
              i > 0 && "md:border-l md:border-border md:pl-4",
              i < bands.length - 1 && "md:pr-4"
            )}
          >
            <span className={cn(textStyles.sectionHeading, band.tone)}>
              {band.from}
            </span>
            <span className="text-ui font-medium text-foreground">
              {band.label}
            </span>
            <span className={cn(textStyles.body, "mt-1")}>{band.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
