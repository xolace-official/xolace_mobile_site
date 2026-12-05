"use client"

import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "motion/react"
import { Flame, PenLine, Sparkles, Users, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { CardHeading, Body } from "@/components/shared/ledger"

type Step = { icon: LucideIcon; title: string; text: string }

// One night with Xolace (docs/xolace.md §6–8): the Fire reflects, Kindling routes, and sometimes the route is a person
const STEPS: Step[] = [
  {
    icon: PenLine,
    title: "You write it down.",
    text: "Whatever's on your mind, in your own words.",
  },
  {
    icon: Flame,
    title: "The Fire reflects it back.",
    text: "The AI finds the words for what you're feeling.",
  },
  {
    icon: Sparkles,
    title: "A Kindling gives you something to do.",
    text: "Something small for right now, from a shelf we built and vetted.",
  },
  {
    icon: Users,
    title: "Sometimes, that's a person.",
    text: "A trained peer listener, or help reaching someone in your life.",
  },
]

const STEP_MS = 2400

// Every step shows lit until the list is on screen; then the light walks down it, one step at a time, and loops.
// Under reduced motion they all stay lit.
export function NightSteps() {
  const ref = useRef<HTMLOListElement>(null)
  const inView = useInView(ref, { margin: "-80px 0px" })
  const reduce = useReducedMotion()
  const [tick, setTick] = useState(0)
  const walking = inView && !reduce
  const active = walking ? tick % STEPS.length : null

  useEffect(() => {
    if (!walking) return
    const timer = setInterval(() => setTick((t) => t + 1), STEP_MS)
    return () => clearInterval(timer)
  }, [walking])

  return (
    <ol ref={ref} className="relative flex flex-col gap-6 md:gap-8">
      <span
        aria-hidden
        className="absolute top-6 bottom-6 left-[21px] w-px bg-border"
      />
      {STEPS.map(({ icon: Icon, title, text }, i) => {
        const lit = active === null || active === i
        return (
          <li key={title} className="relative flex gap-4">
            <span
              aria-hidden
              className={cn(
                "relative flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-700",
                lit
                  ? "border-primary/40 bg-background text-primary"
                  : "border-border bg-background text-muted-foreground"
              )}
            >
              <Icon className="size-5" strokeWidth={1.5} />
            </span>
            <div className="flex flex-col gap-1">
              <CardHeading
                className={cn(
                  "transition-colors duration-700",
                  !lit && "text-muted-foreground"
                )}
              >
                {title}
              </CardHeading>
              <Body>{text}</Body>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
