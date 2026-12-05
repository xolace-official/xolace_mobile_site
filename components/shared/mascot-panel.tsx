import type { ReactNode } from "react"
import Image from "next/image"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeader } from "@/components/shared/ledger"
import { cn } from "@/lib/utils"

// A page's closing panel: a faint rose card with the header and two equal buttons beside the mascot (above it,
// centred, on phones). Put it in a `Section labelledBy={titleId}`. Used by /support-us, /faq and /pricing.
// `actionsClassName` restyles the row the buttons sit in (/pricing puts the store badges there); `note` is fine print
// under them.
export function MascotPanel({
  titleId,
  title,
  description,
  children,
  actionsClassName,
  note,
}: {
  titleId: string
  title: string
  description: string
  children: ReactNode
  actionsClassName?: string
  note?: ReactNode
}) {
  return (
    <div className="relative grid gap-8 overflow-hidden rounded-2xl border border-primary/20 bg-primary/[0.04] p-6 text-center md:grid-cols-[minmax(0,1fr)_14rem] md:items-center md:gap-14 md:p-12 md:text-left">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-20 size-96 rounded-full bg-primary/[0.06] blur-[120px]"
      />
      <Image
        src="/logo/favicon.png"
        alt=""
        width={455}
        height={549}
        sizes="(min-width: 768px) 200px, 96px"
        className="animate-drift relative mx-auto w-24 md:order-last md:w-48"
      />
      <div className="relative">
        <Reveal>
          <SectionHeader
            id={titleId}
            title={title}
            description={description}
            className="items-center text-center md:items-start md:text-left"
          />
        </Reveal>
        <div
          className={cn(
            "mt-10 grid gap-3 sm:grid-cols-2 md:max-w-lg",
            actionsClassName
          )}
        >
          {children}
        </div>
        {note && (
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground md:max-w-lg">
            {note}
          </p>
        )}
      </div>
    </div>
  )
}
