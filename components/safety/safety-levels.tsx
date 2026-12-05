"use client"

import { m as motion } from "motion/react"
import { SAFETY_LEVELS } from "@/lib/safety"
import { cn } from "@/lib/utils"
import { Body, CardHeading } from "@/components/shared/ledger"

const ease = [0.16, 1, 0.3, 1] as const

// The four levels the check can give, each card one bar fuller than the last; crisis is the rose one
export function SafetyLevels() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
      {SAFETY_LEVELS.map((level, i) => {
        const crisis = i === SAFETY_LEVELS.length - 1
        return (
          <motion.li
            key={level.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px 0px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease }}
            className={cn(
              "flex flex-col gap-4 rounded-2xl border p-6 md:p-8",
              crisis
                ? "border-primary/30 bg-primary/[0.03]"
                : "border-border/60 bg-xo-surface-lowest"
            )}
          >
            <span aria-hidden className="flex gap-1">
              {SAFETY_LEVELS.map((_, j) => (
                <motion.span
                  key={j}
                  className={cn(
                    "h-1.5 w-6 origin-left rounded-full",
                    j > i
                      ? "bg-foreground/10"
                      : crisis
                        ? "bg-primary"
                        : "bg-foreground/70"
                  )}
                  initial={{ scaleX: j > i ? 1 : 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "-60px 0px" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + i * 0.1 + j * 0.08,
                    ease,
                  }}
                />
              ))}
            </span>
            <CardHeading className={cn(crisis && "text-primary")}>
              <span className="sr-only">Level {i + 1}: </span>
              {level.name}
            </CardHeading>
            <Body>{level.does}</Body>
          </motion.li>
        )
      })}
    </ol>
  )
}
