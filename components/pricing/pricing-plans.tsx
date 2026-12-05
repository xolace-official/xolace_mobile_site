"use client"

import { useState } from "react"
import { useRegion } from "@/hooks/use-region"
import { getPlusPrice, type Billing } from "@/lib/pricing"
import { HeroGlow, Section, SectionHeader } from "@/components/shared/ledger"
import { Reveal } from "@/components/shared/reveal"
import { PricingHero } from "./pricing-hero"
import { PlanTable } from "./plan-table"

// The hero and the table are one section, so the yearly / monthly switch sits close to the prices it changes
export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("annual")
  // Falls back to the global (USD) price until a region has its own entry in lib/pricing.ts.
  const price = getPlusPrice(useRegion())

  return (
    <Section
      width="landing"
      backdrop={
        <div aria-hidden className="absolute inset-0 mask-b-from-40%">
          <HeroGlow />
        </div>
      }
    >
      <PricingHero
        billing={billing}
        onBillingChange={setBilling}
        price={price}
      />
      <PlanTable
        billing={billing}
        price={price}
        className="mt-16 md:mt-20"
        header={
          <Reveal>
            <SectionHeader
              id="plans-title"
              title="Free and Plus, side by side."
              description="Everything in the app, and what each plan gives you."
            />
          </Reveal>
        }
      />
    </Section>
  )
}
