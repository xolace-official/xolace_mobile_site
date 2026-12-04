import { cn } from "@/lib/utils"
import { HABITS } from "@/lib/manifesto"
import { Reveal } from "@/components/shared/reveal"
import {
  Body,
  CardHeading,
  Section,
  SectionHeading,
  textStyles,
} from "@/components/shared/ledger"
import { CareWeek } from "./care-week"

// docs/xolace.md §4: the vision (care as ordinary as skincare) and the two habits behind it
export function QuietPart() {
  return (
    <Section
      id="skincare"
      width="landing"
      title="Skincare for your mind."
      description="Nobody waits for their skin to get bad before they look after it. Your mind deserves the same small, daily care."
    >
      <CareWeek />

      <ul className="mt-4 grid gap-4 md:mt-6 md:grid-cols-2 md:gap-6">
        {HABITS.map(({ icon: Icon, title, text, note }, i) => (
          <li key={title}>
            <Reveal
              delay={i * 0.08}
              className="flex h-full flex-col gap-4 rounded-2xl border border-border/60 bg-xo-surface-lowest p-6 md:p-8"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon aria-hidden className="size-5" strokeWidth={1.5} />
              </span>
              <div className="flex flex-col gap-1">
                <CardHeading>{title}</CardHeading>
                <span className="text-xs text-muted-foreground">{note}</span>
              </div>
              <Body>{text}</Body>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-16 flex max-w-3xl flex-col gap-4 md:mt-24">
        <Body>
          In ten years, we want the instinct on a heavy night to change.
        </Body>
        <p className={cn(textStyles.sectionHeading, "text-muted-foreground")}>
          <span className="line-through decoration-primary decoration-2">
            Scroll.
          </span>{" "}
          <span className="line-through decoration-primary decoration-2">
            Push it down.
          </span>
        </p>
        <SectionHeading as="p">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            &ldquo;Let me go to Xolace.&rdquo;
          </span>
        </SectionHeading>
      </Reveal>
    </Section>
  )
}
