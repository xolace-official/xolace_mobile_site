import { Gift as GiftIcon } from "lucide-react"
import {
  Body,
  CardHeading,
  DisplayHeading,
  Lead,
} from "@/components/shared/ledger"
import { giftTitle, type Gift } from "@/lib/gift-lookup"

// What a credit gift and a Plus month give, in the words the pricing page uses
const GIFT_ABOUT: Record<Gift["kind"], string> = {
  credits:
    "Credits are what talking it through and making music run on in Xolace. Gifted credits never expire.",
  plus_month:
    "Everything Xolace Plus adds, for a month. If you already have Plus, this month starts when yours ends.",
}

// Who sent it (when they signed it), what it gives, and their note
export function GiftDetails({ gift }: { gift: Gift }) {
  return (
    <>
      <DisplayHeading className="mt-6">
        {gift.name
          ? `${gift.name} sent you a gift.`
          : "Someone sent you a gift."}
      </DisplayHeading>
      <Lead className="mt-8 max-w-2xl">
        It&rsquo;s yours once you claim it in the Xolace app.
      </Lead>

      <article className="mt-10 flex flex-col gap-4 rounded-2xl bg-xo-surface-lowest p-6 md:p-8">
        <div className="flex items-center gap-4">
          <span
            aria-hidden
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/[0.08]"
          >
            <GiftIcon className="size-5 text-primary" strokeWidth={1.75} />
          </span>
          <CardHeading as="p">{giftTitle(gift)}</CardHeading>
        </div>
        <Body>{GIFT_ABOUT[gift.kind]}</Body>

        {gift.note && (
          <figure className="mt-2 rounded-2xl bg-primary/[0.04] p-6">
            <blockquote className="text-lg leading-[1.45] whitespace-pre-line text-foreground md:text-xl">
              &ldquo;{gift.note}&rdquo;
            </blockquote>
            {gift.name && (
              <figcaption className="mt-4 text-sm text-muted-foreground">
                {gift.name}
              </figcaption>
            )}
          </figure>
        )}
      </article>
    </>
  )
}
