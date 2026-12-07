import Link from "next/link"
import { ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DisplayHeading,
  HeroGlow,
  Lead,
  Section,
  ledgerButton,
} from "@/components/shared/ledger"
import { LETTER_ID } from "./founder-letter"

// The page's h1 and its line render at once (they're the largest paint), so nothing here animates in
export function AboutHero() {
  return (
    <Section
      width="landing"
      className="overflow-hidden"
      // Faded at the bottom: HeroGlow on its own ends in a hard line where the section clips it
      backdrop={
        <div aria-hidden className="absolute inset-0 mask-b-from-40%">
          <HeroGlow />
        </div>
      }
    >
      {/* Centred, like every hero on the site */}
      <div className="flex flex-col items-center text-center">
        <DisplayHeading className="max-w-3xl">
          We built the room we couldn&apos;t find.
        </DisplayHeading>
        <Lead className="mt-8 max-w-2xl">
          A place to name what you&apos;re feeling while it&apos;s still small.
          It checks back on you after, and helps you reach people when you need
          more.
        </Lead>
        {/* Two equal columns from sm, so both buttons take the wider one's width (as on the home hero) */}
        <div className="mt-10 grid w-full gap-3 sm:w-auto sm:grid-cols-2">
          <a
            href={`#${LETTER_ID}`}
            className={cn(
              ledgerButton.primary,
              // The transparent border matches the secondary's 1px border, so both are the same height
              "border border-transparent font-medium sm:px-8"
            )}
          >
            Read the letter
            <ArrowDown aria-hidden className="size-4" />
          </a>
          <Link
            href="/manifesto"
            className={cn(ledgerButton.secondary, "font-medium sm:px-8")}
          >
            Our approach
          </Link>
        </div>
      </div>
    </Section>
  )
}
