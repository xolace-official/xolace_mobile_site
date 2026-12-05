import { GET_HELP_POINTS } from "@/lib/safety"
import { GetHelpPhone } from "@/components/shared/get-help-phone"
import { Reveal } from "@/components/shared/reveal"
import { cn } from "@/lib/utils"
import { Body, CardHeading, SectionHeading } from "@/components/shared/ledger"

// The app's Get help now page, annotated: numbered pins on the real screen, the same numbers on the list beside it.
// On phones the screen sits between the title and the list, so the pins are seen before they're explained.
const pin =
  "flex size-8 shrink-0 items-center justify-center rounded-full bg-background text-ui-sm font-medium text-foreground ring-2 ring-accent"

export function GetHelpGuide() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-x-20 lg:gap-y-10">
      <Reveal className="lg:col-start-1 lg:self-end">
        <SectionHeading as="h3">Get help now, wherever you are.</SectionHeading>
      </Reveal>

      <div className="relative mx-auto w-52 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-68">
        <GetHelpPhone className="w-full lg:w-full" />
        {GET_HELP_POINTS.map(({ id, top }, i) => (
          <span
            key={id}
            aria-hidden
            style={{ top }}
            className={cn(pin, "absolute -right-4 -translate-y-1/2")}
          >
            {i + 1}
          </span>
        ))}
      </div>

      <ol className="flex flex-col border-t border-border lg:col-start-1">
        {GET_HELP_POINTS.map(({ id, label, text }, i) => (
          <li key={id} className="border-b border-border py-6">
            <Reveal delay={i * 0.08} className="flex gap-4">
              <span aria-hidden className={pin}>
                {i + 1}
              </span>
              <div className="flex flex-col gap-2">
                <CardHeading>{label}</CardHeading>
                <Body>{text}</Body>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}
