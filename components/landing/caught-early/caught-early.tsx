"use client"

import { useRef, useState } from "react"
import { m as motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Eyebrow,
  Lead,
  Section,
  SectionHeading,
  ledgerButton,
} from "@/components/shared/ledger"
import { BEATS, CAUGHT_EARLY, CHECK_IN_ANSWERED, WEEK_DAYS } from "./beats"
import { NotificationBanner, ScreenFrame } from "./beat-screens"
import { WeekKeys } from "./week-keys"

const ease = [0.16, 1, 0.3, 1] as const

// "Caught early.": preventive care and proactive support, told as one example week on a single stage. The visitor
// steps through the week with the day keys (or "Next"); each day shows a real app screen beside what happens.
export function CaughtEarly() {
  const [active, setActive] = useState(0)
  // Tuesday's screen can be answered, as in the app; moving to another day resets it
  const [answered, setAnswered] = useState(false)
  // The answer button disappears with the question, so focus moves to the way back
  const againRef = useRef<HTMLButtonElement>(null)

  const select = (beat: number) => {
    setActive(beat)
    setAnswered(false)
  }
  const beat = BEATS[active]
  const next = (active + 1) % BEATS.length

  return (
    <Section
      id="early"
      // The home sections' shared container, so the panel lines up with the sections around it
      width="landing"
      title={
        <>
          {CAUGHT_EARLY.title}{" "}
          <span className="text-muted-foreground">
            {CAUGHT_EARLY.titleRest}
          </span>
        </>
      }
      description={CAUGHT_EARLY.description}
      className="scroll-mt-16"
    >
      <div className="grid overflow-hidden rounded-2xl border border-border bg-xo-surface-lowest lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col justify-between gap-10 p-6 md:p-8 lg:p-12">
          {/* Every day's text stays in the page (hidden until shown), so it's in the server HTML */}
          <div aria-live="polite">
            {BEATS.map((b, i) => (
              <motion.div
                key={b.key}
                hidden={i !== active}
                initial={false}
                animate={{ opacity: i === active ? 1 : 0 }}
                transition={{ duration: 0.5, ease }}
              >
                <Eyebrow className="text-primary">{b.when}</Eyebrow>
                <SectionHeading as="h3" className="mt-6">
                  {b.title}
                </SectionHeading>
                <Lead className="mt-8 max-w-md">{b.body}</Lead>
                {b.key === "check" && (
                  <div className="mt-4 flex min-h-11 items-center text-ui-sm text-muted-foreground">
                    {answered ? (
                      <button
                        ref={againRef}
                        type="button"
                        onClick={() => setAnswered(false)}
                        className="min-h-11 underline underline-offset-4 transition-colors hover:text-foreground"
                      >
                        See the question again
                      </button>
                    ) : (
                      <span>
                        Try it: tap “Still sitting with it” on the screen.
                      </span>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          <div>
            <button
              type="button"
              onClick={() => select(next)}
              className={cn(ledgerButton.secondary, "min-h-11")}
            >
              {next === 0
                ? "Back to Monday"
                : `Next: ${WEEK_DAYS[BEATS[next].day]}`}
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center px-6 pb-6 md:px-8 md:pb-8 lg:border-l lg:border-border lg:px-12 lg:py-12">
          <motion.div
            key={answered ? "answered" : beat.key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease }}
          >
            {beat.key === "check" && answered ? (
              <ScreenFrame
                name={CHECK_IN_ANSWERED.screen}
                alt={CHECK_IN_ANSWERED.alt}
              />
            ) : beat.key === "light" ? (
              <ScreenFrame name={beat.screen} alt="">
                <NotificationBanner alt={beat.alt} />
              </ScreenFrame>
            ) : (
              <ScreenFrame name={beat.screen} alt={beat.alt}>
                {beat.key === "check" && (
                  // Sits over the "Still sitting with it" row of the screenshot
                  <button
                    type="button"
                    onClick={() => {
                      setAnswered(true)
                      requestAnimationFrame(() => againRef.current?.focus())
                    }}
                    aria-label="Answer “Still sitting with it”"
                    className="animate-breathe absolute inset-x-[2%] top-[60.3%] h-[10%] rounded-2xl ring-2 ring-foreground/50 transition-shadow hover:ring-foreground focus-visible:ring-primary focus-visible:outline-none"
                  />
                )}
              </ScreenFrame>
            )}
          </motion.div>
        </div>

        {/* On phones the keys lead the card, so the day's text changes in view of the key that was tapped */}
        <div className="order-first border-b border-border px-4 py-5 md:px-8 lg:order-none lg:col-span-2 lg:border-t lg:border-b-0 lg:px-12 lg:py-6">
          <WeekKeys active={active} onSelect={select} />
        </div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">{CAUGHT_EARLY.note}</p>
    </Section>
  )
}
