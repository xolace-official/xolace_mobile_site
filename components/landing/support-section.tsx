"use client"

import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { m as motion } from "motion/react"
import { cn } from "@/lib/utils"
import { SUPPORT_WAYS } from "@/lib/support-ways"
import {
  Section,
  SectionHeader,
  ledgerButton,
  textStyles,
} from "@/components/shared/ledger"
import { Reveal } from "@/components/shared/reveal"

const ease = [0.16, 1, 0.3, 1] as const

// "Believe in what we're building?": the quiet last section. A panel with the message beside the three ways to help
// (shared with /support-us), so it places its own SectionHeader and names the section through labelledBy.
export function SupportSection() {
  return (
    <Section id="support" labelledBy="support-title">
      {/* The panel starts at md: on phones the content sits on the page background, so it gets the full width */}
      <div className="relative md:overflow-hidden md:rounded-2xl md:border md:border-border/50 md:bg-xo-surface-lowest md:px-12 md:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden md:block"
        >
          <div className="absolute -top-32 -left-24 size-96 rounded-full bg-primary/[0.08] blur-[120px]" />
          <div className="absolute -right-20 -bottom-32 size-80 rounded-full bg-accent/[0.05] blur-[120px]" />
        </div>

        <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal>
            <SectionHeader
              id="support-title"
              eyebrow="Support Xolace"
              title="Believe in what we're building?"
              description="You don't need Plus to stand behind it. Share it, cheer it on, or help us take the next step."
            />
            <Link
              href="/support-us"
              className={cn(
                ledgerButton.primary,
                "mt-10 border border-transparent font-medium"
              )}
            >
              See how you can help
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </Reveal>

          <ul className="flex flex-col gap-3">
            {SUPPORT_WAYS.map(({ number, icon: Icon, title, text }, i) => (
              <motion.li
                key={number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease }}
              >
                <Link
                  href="/support-us#ways-to-help"
                  className="group flex items-start gap-4 rounded-2xl border border-border/50 bg-background/60 p-6 transition-colors duration-500 hover:border-primary/30 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/[0.06] text-primary">
                    <Icon aria-hidden className="size-4" strokeWidth={1.5} />
                  </span>
                  <span className="flex flex-1 flex-col gap-2">
                    <span className="flex items-center justify-between gap-3">
                      <span className={textStyles.cardHeading}>{title}</span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                      />
                    </span>
                    <span className={textStyles.body}>{text}</span>
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
