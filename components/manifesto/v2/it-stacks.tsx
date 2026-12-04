import { Check, X } from "lucide-react"
import { Reveal } from "@/components/shared/reveal"
import { Body, CardHeading, Lead, Section } from "@/components/shared/ledger"
import { StackCurve } from "./stack-curve"

// docs/xolace.md §3: the guardrail under the bet, which doesn't bend
const GUARDRAIL = [
  { win: true, text: "Fewer people needing care is a win." },
  {
    win: false,
    text: "People who need care and don't get it is a failure, however good our other numbers look.",
  },
]

// Copy follows docs/xolace.md §2 and §3: compounding, and "fewer people reach the queue" framed as a bet.
export function ItStacks() {
  return (
    <Section
      id="it-stacks"
      width="landing"
      title="It doesn't stay small."
      description="It stacks: one hard week on another, one unspoken thing under the next. By the time it has a name, it often needs a professional, and the queue for that is long."
    >
      <StackCurve />

      <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal className="flex flex-col gap-4">
          <CardHeading>We work the other end.</CardHeading>
          <Lead className="text-foreground">
            Others work on moving the queue faster. We think that when Xolace
            works,{" "}
            <span className="text-primary">
              fewer people ever reach the queue
            </span>
            , because what they carried got caught while it was small.
          </Lead>
        </Reveal>
        <Reveal
          delay={0.1}
          className="rounded-2xl border border-border/60 bg-xo-surface-lowest p-6 md:p-8"
        >
          <Body>It&apos;s a bet we have to prove, with one line under it:</Body>
          <ul className="mt-6 flex flex-col gap-4">
            {GUARDRAIL.map(({ win, text }) => (
              <li key={text} className="flex gap-4">
                <span
                  className={
                    win
                      ? "flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-foreground"
                      : "flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                  }
                >
                  {win ? (
                    <Check aria-hidden className="size-4" strokeWidth={2} />
                  ) : (
                    <X aria-hidden className="size-4" strokeWidth={2} />
                  )}
                  <span className="sr-only">{win ? "Win:" : "Failure:"}</span>
                </span>
                <Body className="text-foreground">{text}</Body>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
