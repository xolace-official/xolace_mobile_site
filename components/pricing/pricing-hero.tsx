"use client"

import type { Billing, PlusPrice } from "@/lib/pricing"
import { DisplayHeading, Lead } from "@/components/shared/ledger"
import { BillingToggle } from "./billing-toggle"

// Centred like every page hero; the h1 and its line render at once. The yearly / monthly switch sits under them and
// sets the prices in the table below, which shares this section (PricingPlans).
export function PricingHero({
  billing,
  onBillingChange,
  price,
}: {
  billing: Billing
  onBillingChange: (billing: Billing) => void
  price: PlusPrice
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <DisplayHeading className="max-w-3xl">
        Putting what you feel into words is free. It always will be.
      </DisplayHeading>
      <Lead className="mt-8 max-w-2xl">
        Understanding what you feel shouldn&rsquo;t depend on whether you can
        pay. Plus helps with what comes next: support set up for your day, a
        clearer view of what&rsquo;s building, and every reflection you&rsquo;ve
        ever written.
      </Lead>
      <BillingToggle
        billing={billing}
        onChange={onBillingChange}
        price={price}
        className="mt-10"
      />
    </div>
  )
}
