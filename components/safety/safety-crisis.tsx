import { getTopic } from "@/lib/safety"
import { Reveal } from "@/components/shared/reveal"
import { Body, CardHeading, Section } from "@/components/shared/ledger"
import { CrisisFlow } from "./crisis-flow"
import { GetHelpGuide } from "./get-help-guide"

const topic = getTopic("crisis")
const claim = (id: string) => topic.claims.find((c) => c.id === id)!
const PROMISES = ["crisis-free", "crisis-memory", "crisis-recorded"].map(claim)

export function SafetyCrisis() {
  return (
    <Section
      id="crisis"
      width="landing"
      className="scroll-mt-16"
      title="What happens at crisis."
      description={topic.lead}
    >
      <CrisisFlow />

      <div className="mt-16 md:mt-24">
        <GetHelpGuide />
      </div>

      <ul className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-6">
        {PROMISES.map(({ id, label, icon: Icon, text }, i) => (
          <li key={id}>
            <Reveal delay={i * 0.1} className="flex flex-col gap-4">
              {Icon && (
                <span className="flex size-11 items-center justify-center rounded-full bg-accent/15 text-foreground">
                  <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                </span>
              )}
              <CardHeading>{label}</CardHeading>
              <Body>{text}</Body>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-xs text-muted-foreground md:mt-12">
        Real screens from the app. The words typed are an example.
      </p>
    </Section>
  )
}
