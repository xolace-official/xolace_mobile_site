"use client"

import { CircleDashed } from "lucide-react"
import { m as motion } from "motion/react"
import { GAPS, GAPS_ID } from "@/lib/safety"
import { Body, Section, SectionHeader } from "@/components/shared/ledger"
import { Reveal } from "@/components/shared/reveal"

const ease = [0.16, 1, 0.3, 1] as const

// The honest list, in the page's one rose panel: each gap an open circle, still to close
export function SafetyGaps() {
  return (
    <Section
      id={GAPS_ID}
      width="landing"
      className="scroll-mt-16"
      labelledBy="gaps-title"
    >
      <div className="relative overflow-hidden rounded-2xl border border-primary/15 bg-primary/[0.03] p-6 md:p-12">
        {/* Work in progress, drawn: a big open circle turning slowly in the panel's corner, under the header */}
        <CircleDashed
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 size-80 animate-spin text-muted-foreground/[0.12] [animation-duration:120s] motion-reduce:animate-none md:size-[28rem]"
          strokeWidth={0.5}
        />
        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
          <Reveal>
            <SectionHeader
              id="gaps-title"
              title="Not built yet."
              description="We would rather you hear this from us. We update this list as each one is fixed."
            />
          </Reveal>
          <ul className="border-t border-border">
            {GAPS.map((gap, i) => (
              <motion.li
                key={gap.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px 0px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease }}
                className="flex gap-4 border-b border-border py-5"
              >
                <CircleDashed
                  aria-hidden
                  className="mt-1 size-5 shrink-0 text-muted-foreground"
                  strokeWidth={1.5}
                />
                <Body className="text-foreground">{gap.text}</Body>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
