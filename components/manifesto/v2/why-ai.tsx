import { Footprints, HandHeart, Users, type LucideIcon } from "lucide-react"
import { Reveal } from "@/components/shared/reveal"
import { Body, CardHeading, Lead, Section } from "@/components/shared/ledger"
import { FireCircle } from "./fire-circle"
import { NightSteps } from "./night-steps"
import { SplitBar } from "./split-bar"

// docs/xolace.md §5: the three things only people give
const ONLY_PEOPLE: { icon: LucideIcon; label: string; text: string }[] = [
  {
    icon: HandHeart,
    label: "Chosen",
    text: "By someone who had no obligation to choose you.",
  },
  {
    icon: Footprints,
    label: "Been there",
    text: "Someone who went through it and came out the other side.",
  },
  {
    icon: Users,
    label: "Not alone",
    text: "Proof that you aren't uniquely, privately broken.",
  },
]

// Illustrative, not real sessions: the caption under them says so
const EXAMPLES = [
  "Some days I feel like I'm performing being okay and no one can tell.",
  "The exhaustion isn't physical. It's from pretending.",
  "I've described it to three different people and none of them got it. I'm not even sure I got it.",
]

export function WhyAI() {
  return (
    <Section
      id="why-ai"
      width="landing"
      title="We need to be honest about something."
      description="An AI has never felt the weight on its own chest at 2am. We built on it anyway, because we think of it as 80/20."
    >
      <SplitBar />

      <div className="mt-12 grid items-center gap-12 md:mt-16 lg:grid-cols-[30rem_minmax(0,1fr)] lg:gap-16">
        <FireCircle />
        <div className="flex flex-col gap-8">
          <Lead className="text-foreground">
            Think of it as a campfire. One night by it goes like this:
          </Lead>
          <NightSteps />
        </div>
      </div>

      <div className="mt-16 md:mt-24">
        <Reveal>
          <CardHeading as="p">
            What no AI can give, however good it gets:
          </CardHeading>
        </Reveal>
        <ul className="mt-6 grid gap-4 md:mt-8 md:grid-cols-3 md:gap-6">
          {ONLY_PEOPLE.map(({ icon: Icon, label, text }, i) => (
            <li key={label}>
              <Reveal
                delay={i * 0.1}
                className="flex h-full flex-col gap-4 rounded-2xl border border-accent/25 bg-accent/[0.05] p-6 md:p-8"
              >
                <span className="flex size-14 items-center justify-center rounded-full bg-accent/15 text-foreground">
                  <Icon aria-hidden className="size-6" strokeWidth={1.5} />
                </span>
                <CardHeading>{label}</CardHeading>
                <Body>{text}</Body>
              </Reveal>
            </li>
          ))}
        </ul>
        <figure className="mt-16 md:mt-24">
          <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
            {EXAMPLES.map((quote, i) => (
              <li
                key={quote}
                // Each bubble drifts on its own beat, like voices across a fire
                className="animate-drift"
                style={{ animationDelay: `${i * 1.3}s` }}
              >
                <Reveal delay={i * 0.1} className="h-full">
                  <blockquote className="h-full rounded-2xl rounded-bl-md border border-primary/15 bg-primary/[0.04] p-6 md:p-8">
                    <CardHeading as="p" className="italic">
                      &ldquo;{quote}&rdquo;
                    </CardHeading>
                  </blockquote>
                </Reveal>
              </li>
            ))}
          </ul>
          <figcaption className="mt-4 text-xs text-muted-foreground">
            Examples of what people share
          </figcaption>
        </figure>

        <Reveal className="mt-12 md:mt-16">
          <Lead className="mx-auto max-w-2xl text-center text-foreground">
            The Fire helps you find the words. Someone else helps you feel less
            alone in them.
          </Lead>
        </Reveal>
      </div>
    </Section>
  )
}
