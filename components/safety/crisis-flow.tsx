"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { m as motion, useInView, useReducedMotion } from "motion/react"
import { Iphone } from "@/components/ui/iphone"
import { CRISIS_FLOW, getTopic } from "@/lib/safety"
import { cn } from "@/lib/utils"
import { textStyles } from "@/components/shared/ledger"

const STEP_MS = 4000
// The screen inside the frame: 90% of the frame's 208px on phones and 272px on desktop
const SIZES = "(min-width: 1024px) 245px, 188px"

const claims = getTopic("crisis").claims
const STEPS = CRISIS_FLOW.map((step) => ({
  ...step,
  text: claims.find((c) => c.id === step.claimId)!.text,
}))

// A crisis moment in the app's own screens: thinking, then the reflection with its offer of help, then the people
// who answer. It steps on by itself while in view (not under reduced motion); picking a step stops it there.
export function CrisisFlow() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-80px 0px" })
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [picked, setPicked] = useState(false)
  const playing = inView && !reduce && !picked

  useEffect(() => {
    if (!playing) return
    const id = setInterval(
      () => setActive((a) => (a + 1) % STEPS.length),
      STEP_MS
    )
    return () => clearInterval(id)
  }, [playing])

  return (
    <div
      ref={ref}
      className="grid items-center gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-20"
    >
      <div className="mx-auto w-52 lg:w-68">
        <Iphone>
          {STEPS.map((step, i) => (
            <Image
              key={step.id}
              src={step.src}
              alt={step.alt}
              aria-hidden={i !== active}
              width={591}
              height={1280}
              sizes={SIZES}
              className={cn(
                "absolute inset-0 size-full object-cover object-top transition-opacity duration-700",
                i === active ? "opacity-100" : "opacity-0"
              )}
            />
          ))}
        </Iphone>
      </div>

      <ol className="flex flex-col gap-2">
        {STEPS.map((step, i) => {
          const on = i === active
          return (
            <li key={step.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(i)
                  setPicked(true)
                }}
                className={cn(
                  "relative flex w-full gap-4 overflow-hidden rounded-2xl border p-5 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none md:p-6",
                  on
                    ? "border-accent/50 bg-accent/[0.06]"
                    : "border-transparent hover:bg-secondary"
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full text-ui font-medium transition-colors",
                    on
                      ? "bg-accent/20 text-foreground"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  {i + 1}
                </span>
                <span className="flex flex-col gap-2">
                  <span
                    className={cn(
                      textStyles.cardHeading,
                      !on && "text-muted-foreground"
                    )}
                  >
                    {step.title}
                  </span>
                  <span className={textStyles.body}>{step.text}</span>
                </span>
                {/* How long until the next screen; only while it's stepping on by itself */}
                {on && playing && (
                  <motion.span
                    key={active}
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                  />
                )}
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
