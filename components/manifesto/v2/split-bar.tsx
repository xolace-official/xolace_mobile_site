"use client"

import { m as motion } from "motion/react"
import { Flame, Users } from "lucide-react"

// The 80/20, drawn: the AI's share fills in first, people hold the last fifth
export function SplitBar() {
  return (
    <figure>
      <div className="flex h-14 overflow-hidden rounded-full border border-border md:h-16">
        <motion.div
          className="flex w-4/5 origin-left items-center gap-3 bg-primary/15 px-5 md:px-6"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px 0px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Flame
            aria-hidden
            className="size-5 shrink-0 text-primary"
            strokeWidth={1.5}
          />
          <span className="text-ui font-medium text-foreground">
            80%<span className="hidden sm:inline"> the AI</span>
          </span>
        </motion.div>
        <div className="flex flex-1 items-center justify-center gap-2 bg-accent/15 px-3">
          <Users
            aria-hidden
            className="size-5 shrink-0 text-foreground"
            strokeWidth={1.5}
          />
          <span className="hidden text-ui font-medium text-foreground md:inline">
            20% people
          </span>
        </div>
      </div>
      <figcaption className="mt-3 flex justify-between text-xs text-muted-foreground">
        <span>Words, patterns, there at 3am</span>
        <span>What only people give</span>
      </figcaption>
    </figure>
  )
}
