"use client"

// lg and up: steps scroll past one pinned phone; each title lights up as it becomes active.
import { useEffect, useRef, useState } from "react"
import { useInView } from "motion/react"
import { ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"
import { Eyebrow, Lead, SectionHeading } from "@/components/shared/ledger"
import { PlusLine } from "./plus-line"
import { SAFETY_NOTE, STEPS, type Step } from "./steps"
import { StepPhone } from "./step-phone"

function PinnedStep({
  step,
  index,
  active,
  onActive,
}: {
  step: Step
  index: number
  active: boolean
  onActive: (i: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.6 })
  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])

  return (
    <div ref={ref} className="flex min-h-[80vh] flex-col justify-center">
      <Eyebrow
        className={cn(
          "tabular-nums transition-colors duration-700",
          active && "text-primary"
        )}
      >
        {index + 1} of {STEPS.length}
      </Eyebrow>
      {/* The section-title size, lit while active: the design's emphasis without a one-off size */}
      <SectionHeading
        as="h3"
        className={cn(
          "mt-6 origin-left transition-all duration-700",
          active ? "opacity-100" : "scale-[0.96] opacity-20"
        )}
      >
        {step.title}
      </SectionHeading>
      <div
        className={cn(
          "mt-8 flex max-w-xl flex-col gap-4 transition-opacity duration-700",
          active ? "opacity-100" : "opacity-0"
        )}
      >
        <Lead>{step.body}</Lead>
        {step.key === "support" && <PlusLine className="text-base" />}
      </div>
    </div>
  )
}

// Sits between saying and being named, because that's where the safety check runs
function SafetyInterlude() {
  return (
    <div className="flex max-w-2xl gap-5 py-10">
      <ShieldCheck
        className="mt-2 size-6 shrink-0 text-accent"
        strokeWidth={1.5}
      />
      <Lead>
        <span className="text-foreground">{SAFETY_NOTE.title},</span>{" "}
        {SAFETY_NOTE.body.charAt(0).toLowerCase() + SAFETY_NOTE.body.slice(1)}
      </Lead>
    </div>
  )
}

export function HowItWorksPinned() {
  const [active, setActive] = useState(0)

  return (
    <div className="hidden lg:block">
      <div className="grid grid-cols-[1fr_17rem] gap-16">
        <div>
          {STEPS.map((step, i) => (
            <div key={step.key}>
              <PinnedStep
                step={step}
                index={i}
                active={active === i}
                onActive={setActive}
              />
              {step.key === "say" && <SafetyInterlude />}
            </div>
          ))}
        </div>

        <div>
          {/* Sticky needs every ancestor up to <main> to clip, not hide, its overflow */}
          <div className="sticky top-[14vh] py-[4vh]">
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-x-6 top-1/4 h-1/2 rounded-full bg-primary/15 blur-3xl"
              />
              {/* All four stay mounted and cross-fade, so no screen loads late */}
              <div className="grid">
                {STEPS.map((s, i) => (
                  <div
                    key={s.key}
                    aria-hidden={i !== active}
                    className={cn(
                      "col-start-1 row-start-1 transition-all duration-500",
                      i === active
                        ? "translate-y-0 opacity-100"
                        : i < active
                          ? "-translate-y-3 opacity-0"
                          : "translate-y-3 opacity-0"
                    )}
                  >
                    <StepPhone step={s} eager />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 flex justify-center gap-2">
              {STEPS.map((s, i) => (
                <span
                  key={s.key}
                  className={cn(
                    "h-1 rounded-full transition-all duration-500",
                    i === active ? "w-6 bg-primary" : "w-1.5 bg-foreground/15"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
