import { ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { GetAppLink } from "@/components/shared/get-app-link"
import { ScrollWords } from "@/components/shared/scroll-words"
import {
  Body,
  DisplayHeading,
  HeroGlow,
  Lead,
  Section,
  ledgerButton,
  textStyles,
} from "@/components/shared/ledger"
import { LockScreen } from "./lock-screen"

const NIGHT_ID = "night"

// The h1 and its line are the largest paint, so they render at once; below them the lock screen and the statement animate
export function OpeningV2() {
  return (
    <Section
      width="landing"
      className="overflow-hidden"
      backdrop={
        <div aria-hidden className="absolute inset-0 mask-b-from-40%">
          <HeroGlow />
        </div>
      }
    >
      <div className="flex flex-col items-center text-center">
        <DisplayHeading className="max-w-3xl">
          Why Xolace exists.
        </DisplayHeading>
        <Lead className="mt-8 max-w-2xl">
          Most of what weighs on us never gets a name, so it never gets dealt
          with. We built Xolace to catch it while it&apos;s still small.
        </Lead>
        <div className="mt-10 grid w-full gap-3 sm:w-auto sm:grid-cols-2">
          <GetAppLink
            className={cn(
              ledgerButton.primary,
              "border border-transparent font-medium sm:px-8"
            )}
          />
          <a
            href={`#${NIGHT_ID}`}
            className={cn(ledgerButton.secondary, "font-medium sm:px-8")}
          >
            Read on
            <ArrowDown aria-hidden className="size-4" />
          </a>
        </div>
      </div>

      <div
        id={NIGHT_ID}
        className="mt-20 grid scroll-mt-24 items-center gap-12 md:mt-28 lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-20"
      >
        <LockScreen />
        <div className="flex max-w-2xl flex-col gap-8">
          <Body>A moment most people know, and never talk about.</Body>
          <ScrollWords
            className={textStyles.sectionHeading}
            accent={["place"]}
            text="The weight stays. The next one lands on top. So we kept asking: why isn't there a place for this?"
          />
        </div>
      </div>
    </Section>
  )
}
