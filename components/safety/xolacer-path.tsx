"use client"

import { m as motion } from "motion/react"
import { getTopic } from "@/lib/safety"
import { Body, CardHeading } from "@/components/shared/ledger"

const ease = [0.16, 1, 0.3, 1] as const

// Read here, not passed in: lucide icons are functions, which a server component can't hand to a client one
const STEPS = getTopic("xolacers").claims.filter((c) => c.group === "role")

// The steps before someone becomes a Xolacer, joined by a line that draws down as it scrolls in
export function XolacerPath() {
  return (
    <ol className="flex flex-col gap-8">
      {STEPS.map(({ id, label, icon: Icon, text }, i) => (
        <motion.li
          key={id}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px 0px" }}
          transition={{ duration: 0.6, delay: 0.2 + i * 0.25, ease }}
          className="relative flex gap-4"
        >
          {/* The line down to the next step: from under this circle, across the gap, to the next one */}
          {i < STEPS.length - 1 && (
            <motion.span
              aria-hidden
              className="absolute top-11 -bottom-8 left-[1.3125rem] w-0.5 origin-top bg-primary/30"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-60px 0px" }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.25, ease }}
            />
          )}
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background text-primary">
            {Icon && <Icon aria-hidden className="size-5" strokeWidth={1.5} />}
          </span>
          <div className="flex flex-col gap-2 pt-1.5">
            <CardHeading>{label}</CardHeading>
            <Body>{text}</Body>
          </div>
        </motion.li>
      ))}
    </ol>
  )
}
