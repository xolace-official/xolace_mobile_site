"use client"

import { m as motion } from "motion/react"

const WEEKS = ["Week 1", "Week 4", "Week 8", "Week 12"]
const ease = [0.16, 1, 0.3, 1] as const

// What you carry, week on week: a curve that draws itself, caught early on the left, named (and queued) on the right.
// The labels are HTML over the SVG so they use the site's type and stay readable at every width.
export function StackCurve() {
  return (
    <figure className="relative rounded-2xl border border-border/60 bg-xo-surface-lowest p-6 md:p-8 lg:p-12">
      <div className="relative">
        <svg
          viewBox="0 0 960 300"
          className="block h-auto w-full"
          role="img"
          aria-label="What you carry rises week after week. Caught early, it's still small; by the time it has a name it often needs a professional."
        >
          <line
            x1="0"
            y1="290"
            x2="960"
            y2="290"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <motion.path
            d="M0 280 C 200 272, 320 260, 440 230 S 720 150, 960 70"
            fill="none"
            stroke="var(--muted-foreground)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-80px 0px" }}
            transition={{ duration: 2.2, ease }}
          />
          <circle
            cx="200"
            cy="272"
            r="22"
            fill="var(--primary)"
            opacity="0.15"
            className="animate-gentle-pulse"
          />
          <circle cx="200" cy="272" r="9" fill="var(--primary)" />
          <circle cx="930" cy="80" r="8" fill="var(--muted-foreground)" />
        </svg>
        <div className="absolute top-[52%] left-[22%] hidden max-w-56 md:block">
          <p className="text-ui font-medium text-primary">Caught here</p>
          <p className="text-ui-sm text-muted-foreground">
            Still small. Still yours to set down.
          </p>
        </div>
        <div className="absolute top-0 right-[3%] hidden max-w-60 text-right md:block">
          <p className="text-ui font-medium text-foreground">Named here</p>
          <p className="text-ui-sm text-muted-foreground">
            Often big enough to need a professional, and a long queue.
          </p>
        </div>
      </div>
      <div className="mt-4 flex justify-between text-xs text-muted-foreground">
        {WEEKS.map((week) => (
          <span key={week}>{week}</span>
        ))}
      </div>
      {/* Phones: the two labels sit under the curve */}
      <figcaption className="mt-6 grid grid-cols-2 gap-4 md:hidden">
        <p>
          <span className="block text-ui font-medium text-primary">
            Caught here
          </span>
          <span className="text-ui-sm text-muted-foreground">Still small.</span>
        </p>
        <p className="text-right">
          <span className="block text-ui font-medium text-foreground">
            Named here
          </span>
          <span className="text-ui-sm text-muted-foreground">
            Often needs a professional.
          </span>
        </p>
      </figcaption>
    </figure>
  )
}
