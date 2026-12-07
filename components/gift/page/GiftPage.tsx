import Link from "next/link"
import { GiftClaim } from "@/components/gift/gift-claim"
import { GiftDetails } from "@/components/gift/gift-details"
import {
  DisplayHeading,
  Eyebrow,
  HeroGlow,
  Lead,
  ledgerButton,
} from "@/components/shared/ledger"
import type { GiftLookupResult } from "@/lib/gift-lookup"

// A gift link (https://www.xolaceinc.com/gift/<code>). With the app installed the phone opens the app instead;
// this page is for everyone else: what the gift is, its code, and how to claim it in the app.
export function GiftPage({ result }: { result: GiftLookupResult }) {
  return (
    <main className="pt-16 md:pt-20">
      <section className="section-spacing relative">
        <HeroGlow />
        <div className="section-container-narrow relative z-10">
          <Eyebrow>A gift on Xolace</Eyebrow>
          <GiftPageBody result={result} />
        </div>
      </section>
    </main>
  )
}

function GiftPageBody({ result }: { result: GiftLookupResult }) {
  if (result.status === "ok" && result.gift.claimable) {
    return (
      <>
        <GiftDetails gift={result.gift} />
        <GiftClaim code={result.code} />
      </>
    )
  }

  if (result.status === "unavailable") {
    return (
      <>
        <DisplayHeading className="mt-6">
          Someone sent you a gift.
        </DisplayHeading>
        <Lead className="mt-8 max-w-2xl">
          We couldn&rsquo;t load it just now, but you can still claim it in the
          app with its code.
        </Lead>
        <GiftClaim code={result.code} />
      </>
    )
  }

  // Unknown, malformed, claimed or cancelled: said plainly, and nothing about who holds it
  const copy =
    result.status === "ok"
      ? {
          title: "This gift can’t be claimed.",
          lead: "It’s been claimed already, or the person who sent it cancelled it. If that seems wrong, ask them about it.",
        }
      : {
          title: "We couldn’t find this gift.",
          lead: "Check the link with the person who sent it. A gift code looks like K7QX-29PM.",
        }

  return (
    <>
      <DisplayHeading className="mt-6">{copy.title}</DisplayHeading>
      <Lead className="mt-8 max-w-2xl">{copy.lead}</Lead>
      <div className="mt-10">
        <Link href="/" className={ledgerButton.secondary}>
          What is Xolace?
        </Link>
      </div>
    </>
  )
}
