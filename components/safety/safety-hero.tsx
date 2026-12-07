import { ArrowDown, ShieldCheck } from "lucide-react"
import { SafetyBackdrop } from "./safety-backdrop"
import { cn } from "@/lib/utils"
import { CHECK_ID, GAPS_ID } from "@/lib/safety"
import { SafetyCrisisCard } from "@/components/safety/safety-crisis-card"
import {
  DisplayHeading,
  HeroGlow,
  Lead,
  Section,
  ledgerButton,
} from "@/components/shared/ledger"

// Help comes first: someone in danger sees the crisis line before anything else. The h1 and its line render at once
export function SafetyHero() {
  return (
    <Section
      width="landing"
      className="overflow-hidden"
      backdrop={
        <div aria-hidden className="absolute inset-0 mask-b-from-40%">
          <HeroGlow />
          <SafetyBackdrop icon={ShieldCheck} />
        </div>
      }
    >
      <SafetyCrisisCard />
      <div className="mt-12 flex flex-col items-center text-center md:mt-16">
        <DisplayHeading className="max-w-3xl">Safety at Xolace.</DisplayHeading>
        <Lead className="mt-8 max-w-2xl">
          So you can be honest here: what keeps you safe today, and what we
          haven&rsquo;t built yet. We&rsquo;d rather you hear the second list
          from us.
        </Lead>
        <div className="mt-10 grid w-full gap-3 sm:w-auto sm:grid-cols-2">
          <a
            href={`#${CHECK_ID}`}
            className={cn(
              ledgerButton.primary,
              "border border-transparent font-medium sm:px-8"
            )}
          >
            What&rsquo;s in place
            <ArrowDown aria-hidden className="size-4" />
          </a>
          <a
            href={`#${GAPS_ID}`}
            className={cn(ledgerButton.secondary, "font-medium sm:px-8")}
          >
            Not built yet
            <ArrowDown aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </Section>
  )
}
