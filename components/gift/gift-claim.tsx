import { ArrowUpRight } from "lucide-react"
import { CopyButton } from "@/components/shared/copy-button"
import { DownloadButtons } from "@/components/shared/download-buttons"
import {
  Body,
  CardHeading,
  Eyebrow,
  ledgerButton,
  textStyles,
} from "@/components/shared/ledger"
import { giftSchemeUrl } from "@/lib/app-links"
import { playStoreUrlForGift } from "@/lib/links"

const STEPS = [
  "Get Xolace from the App Store or Google Play.",
  "Sign up, tap “Have a gift code?” and enter your code.",
] as const

// The code to copy, how to claim it, and the ways into the app
export function GiftClaim({ code }: { code: string }) {
  return (
    <div className="mt-10 flex flex-col gap-10">
      <div className="flex flex-col gap-4 rounded-2xl bg-xo-surface-lowest p-6 md:p-8">
        <Eyebrow>Your gift code</Eyebrow>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <CardHeading as="p" className="font-mono tracking-[0.08em]">
            {code}
          </CardHeading>
          <CopyButton text={code} idleText="Copy code" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className={textStyles.cardHeading}>How to claim it</h2>
        <ol className="flex flex-col gap-3">
          {STEPS.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span
                aria-hidden
                className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border font-mono text-xs text-muted-foreground"
              >
                {i + 1}
              </span>
              <Body>{step}</Body>
            </li>
          ))}
        </ol>
        <Body>
          On Android, install from the Google Play button here and the app finds
          the gift for you after you sign up. Already have Xolace? Open this
          link on your phone, or go to Settings, then Claim a gift.
        </Body>
      </div>

      <div className="flex flex-col items-start gap-5">
        <DownloadButtons
          align="start"
          playStoreUrl={playStoreUrlForGift(code)}
        />
        {/* With the app installed the link usually opens it before this page loads; this covers a link
            pasted into a browser or opened in an in-app browser */}
        <a href={giftSchemeUrl(code)} className={ledgerButton.secondary}>
          Open in Xolace
          <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
        </a>
      </div>
    </div>
  )
}
