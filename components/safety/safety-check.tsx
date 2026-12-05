import { CHECK_ID, getTopic } from "@/lib/safety"
import { Reveal } from "@/components/shared/reveal"
import { Body, CardHeading, Section } from "@/components/shared/ledger"

import { SafetyLevels } from "./safety-levels"

const topic = getTopic("check")

// "check-levels" is the cards themselves, so the list under them leaves it out
const CLAIMS = topic.claims.filter((c) => c.id !== "check-levels")

export function SafetyCheck() {
  return (
    <Section
      id={CHECK_ID}
      width="landing"
      className="scroll-mt-16"
      title="Every message is checked first."
      description={topic.lead}
    >
      <SafetyLevels />
      <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {CLAIMS.map(({ id, label, icon: Icon, text }, i) => (
          <li key={id}>
            <Reveal delay={i * 0.08} className="flex flex-col gap-4">
              {Icon && (
                <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary ring-1 ring-border">
                  <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                </span>
              )}
              <CardHeading>{label}</CardHeading>
              <Body>{text}</Body>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
