"use client"

import { LifeBuoy } from "lucide-react"
import { useRegion } from "@/hooks/use-region"
import { getPlusPrice } from "@/lib/pricing"
import { Body, CardHeading, Section } from "@/components/shared/ledger"
import { CrisisLineInline } from "@/components/shared/crisis-lines"
import { DownloadButtons } from "@/components/shared/download-buttons"
import { MascotPanel } from "@/components/shared/mascot-panel"
import { Reveal } from "@/components/shared/reveal"

// The crisis promise first (teal: the one colour for crisis help), then the way in: start free, try Plus in the app
export function PricingClose() {
  const price = getPlusPrice(useRegion())

  return (
    <Section width="landing" labelledBy="pricing-close-title">
      <Reveal>
        <div className="flex flex-col gap-4 rounded-2xl border border-accent/25 bg-accent/[0.06] p-6 sm:flex-row sm:items-start sm:gap-6 md:p-8">
          <LifeBuoy
            aria-hidden
            className="size-6 shrink-0 text-accent"
            strokeWidth={1.5}
          />
          <div className="flex flex-col gap-4">
            <CardHeading>Crisis support is never behind Plus.</CardHeading>
            <Body className="max-w-2xl">
              When a session needs it, Xolace shows crisis resources, on Free
              and on Plus. To talk to someone now: <CrisisLineInline />.
            </Body>
          </div>
        </div>
      </Reveal>

      <div className="mt-4 md:mt-6">
        <MascotPanel
          titleId="pricing-close-title"
          title="Start free."
          description={`Try Plus from inside the app, with a ${price.trialDays}-day free trial on the yearly plan.`}
          actionsClassName="flex justify-center md:justify-start"
          note={`Prices shown are the US price, in ${price.currency}. The App Store and Google Play set the price for each country, so yours may be a little higher or lower, and taxes may apply. You buy and cancel Plus in the app, through the App Store or Google Play.`}
        >
          <DownloadButtons
            align="start"
            className="justify-center md:justify-start"
          />
        </MascotPanel>
      </div>
    </Section>
  )
}
