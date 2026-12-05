import { CircleDashed } from "lucide-react"
import { GAPS, GAPS_ID, getTopic } from "@/lib/safety"
import { Reveal } from "@/components/shared/reveal"
import { Section } from "@/components/shared/ledger"
import { AgeLine } from "./age-line"

const topic = getTopic("age")
const claim = (id: string) => topic.claims.find((c) => c.id === id)!.text
const AGE_GAP = GAPS.find((g) => g.id === "age")!.text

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
      {/* The age gap, said here too so nobody reads the line as enforced */}
      <Reveal className="mt-10 md:mt-12">
        <a
          href={`#${GAPS_ID}`}
          className="group inline-flex min-h-11 items-start gap-3 text-ui-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <CircleDashed
            aria-hidden
            className="mt-0.5 size-4 shrink-0"
            strokeWidth={1.5}
          />
          <span>
            <span className="font-medium text-foreground">Not built yet: </span>
            {AGE_GAP}{" "}
            <span className="underline underline-offset-4">See the list</span>
          </span>
        </a>
      </Reveal>
    </Section>
  )
}
