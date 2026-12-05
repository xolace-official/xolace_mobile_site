import { Flame } from "lucide-react"
import { TWO_DOORS } from "@/lib/manifesto"
import { Reveal } from "@/components/shared/reveal"
import {
  Body,
  CardHeading,
  Lead,
  Section,
  SectionHeading,
} from "@/components/shared/ledger"
import { Spectrum } from "./spectrum"
import { FeedPicture, WaitlistPicture } from "./door-pictures"

// Two doors that don't fit most people, then the third one: name it early
export function SpaceBetween() {
  return (
    <Section
      id="space-between"
      width="landing"
      title="The space between."
      description="There are two systems in the world for dealing with what you feel. Neither one was built for most people."
    >
      <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
        {TWO_DOORS.map(({ icon: Icon, label, title, text }, i) => (
          <li key={title}>
            <Reveal
              delay={i * 0.08}
              className="flex h-full flex-col gap-4 rounded-2xl border border-border/60 bg-xo-surface-lowest p-6 md:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                  <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                </span>
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
              {i === 0 ? <FeedPicture /> : <WaitlistPicture />}
              <CardHeading>{title}</CardHeading>
              <Body>{text}</Body>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-4 md:mt-6">
        <div className="relative grid gap-8 overflow-hidden rounded-2xl border border-primary/30 bg-primary/[0.05] p-6 md:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center lg:gap-12 lg:p-12">
          <div
            aria-hidden
            className="animate-gentle-pulse pointer-events-none absolute -top-32 -left-16 size-80 rounded-full bg-primary/[0.15] blur-[100px]"
          />
          <div className="relative flex flex-col gap-4">
            <span className="flex size-11 items-center justify-center rounded-full bg-primary-strong text-primary-foreground">
              <Flame aria-hidden className="size-5" strokeWidth={1.5} />
            </span>
            <SectionHeading as="h3">Or name it early.</SectionHeading>
          </div>
          <div className="relative flex flex-col gap-6">
            <Spectrum />
            <Lead className="text-foreground">
              Most people live here, without the words for it. It counts.
              That&apos;s where Xolace meets you: before it has a name.
            </Lead>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
