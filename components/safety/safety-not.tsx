"use client"

import { Lock, ShieldCheck } from "lucide-react"
import { SafetyBackdrop } from "./safety-backdrop"
import { m as motion } from "motion/react"
import { getTopic } from "@/lib/safety"
import { cn } from "@/lib/utils"
import { Body, Section, textStyles } from "@/components/shared/ledger"
import { Reveal } from "@/components/shared/reveal"

const topic = getTopic("not")
const CROSSED = topic.claims.filter((c) => c.label)
const CLINICIAN = topic.claims.find((c) => c.id === "not-clinical")!

// Each thing Xolace isn't is crossed out in pink as it scrolls in, with the reason beside it (the manifesto's Never pattern)
export function SafetyNot() {
  return (
    <Section
      id="not"
      width="landing"
      className="scroll-mt-16 overflow-hidden"
      backdrop={<SafetyBackdrop icon={Lock} />}
      title="What Xolace is not."
      description={topic.lead}
    >
      <ul className="border-t border-border">
        {CROSSED.map(({ id, label, text }, i) => (
          <li
            key={id}
            className="grid gap-2 border-b border-border py-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center md:gap-12 md:py-7"
          >
            <p
              className={cn(
                textStyles.cardHeading,
                "relative justify-self-start text-muted-foreground"
              )}
            >
              <span className="sr-only">Not </span>
              {label}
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
      <Reveal className="mt-10 flex items-start gap-4 rounded-2xl border border-border/60 bg-xo-surface-lowest p-6 md:mt-12 md:items-center md:p-8">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary ring-1 ring-border">
          <ShieldCheck aria-hidden className="size-5" strokeWidth={1.5} />
        </span>
        <Body className="text-foreground">{CLINICIAN.text}</Body>
      </Reveal>
    </Section>
  )
}
