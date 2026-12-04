"use client"

import { m as motion } from "motion/react"
import { NEVER } from "@/lib/manifesto"
import { cn } from "@/lib/utils"
import { Body, Section, textStyles } from "@/components/shared/ledger"

// Each line is crossed out in pink as it scrolls into view. The strike is decoration: the heading already says "never".
export function Never() {
  return (
    <Section
      id="never"
      width="landing"
      className="bg-primary/[0.03]"
      title="What Xolace will never be."
      description="Lines we hold, written down so you can hold us to them."
    >
      <ul className="border-t border-border">
        {NEVER.map(({ title, text }, i) => (
          <li
            key={title}
            className="grid gap-2 border-b border-border py-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center md:gap-12 md:py-7"
          >
            <p
              className={cn(
                textStyles.cardHeading,
                "relative justify-self-start text-muted-foreground"
              )}
            >
              {title}
              <motion.span
                aria-hidden
                className="absolute top-[55%] left-0 h-0.5 w-full origin-left rounded-full bg-primary"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-60px 0px" }}
                transition={{
                  duration: 0.7,
                  delay: 0.2 + i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </p>
            <Body>{text}</Body>
          </li>
        ))}
      </ul>
    </Section>
  )
}
