import { getTopic } from "@/lib/safety"
import { Section } from "@/components/shared/ledger"
import { AgeLine } from "./age-line"

const topic = getTopic("age")
const claim = (id: string) => topic.claims.find((c) => c.id === id)!.text

export function SafetyAge() {
  return (
    <Section
      id="age"
      width="landing"
      className="scroll-mt-16"
      title="13 and over."
      description={`${topic.lead} ${claim("age-range")}`}
    >
      <AgeLine
        texts={[
          "Xolace isn’t for under-13s.",
          claim("age-13"),
          claim("age-18chat"),
        ]}
      />
    </Section>
  )
}
