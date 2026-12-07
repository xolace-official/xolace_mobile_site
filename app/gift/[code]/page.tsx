import type { Metadata } from "next"
import { headers } from "next/headers"
import { GiftPage } from "@/components/gift/page/GiftPage"
import { lookupGift, visitorIpFrom } from "@/lib/gift-lookup"

type Props = { params: Promise<{ code: string }> }

// Rendered per request and never cached: whether a gift can still be claimed changes.
// The metadata never reads the gift, so a link unfurled in a chat shows nothing its giver wrote,
// and an unfurl bot's visit doesn't spend a lookup.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params
  const title = "A gift for you"
  const description =
    "Someone sent you a gift on Xolace. Open the link to see it and claim it in the app."
  return {
    title,
    description,
    alternates: { canonical: `/gift/${code}` },
    // A gift link is for one person: out of search, and its code never sent on as a Referer
    robots: { index: false, follow: false },
    referrer: "no-referrer",
    openGraph: { siteName: "Xolace", url: `/gift/${code}`, title, description },
    twitter: { card: "summary_large_image", title, description },
  }
}

export default async function Gift({ params }: Props) {
  const { code } = await params
  const result = await lookupGift(code, {
    visitorIp: visitorIpFrom(await headers()),
  })
  return <GiftPage result={result} />
}
