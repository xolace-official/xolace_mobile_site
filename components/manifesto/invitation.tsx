import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { GetAppLink } from "@/components/shared/get-app-link"
import { Reveal } from "@/components/shared/reveal"
import {
  Lead,
  Section,
  SectionHeader,
  ledgerButton,
} from "@/components/shared/ledger"

const TITLE_ID = "come-home-title"

// The manifesto's last word: a rose panel around the fire, centred, with the hero's button pair
export function Invitation() {
  return (
    <Section id="come-home" width="landing" labelledBy={TITLE_ID}>
      <Reveal>
        <div className="relative flex flex-col items-center overflow-hidden rounded-3xl border border-primary/20 bg-primary/[0.04] px-5 py-12 text-center md:px-16 md:py-20">
          <div
            aria-hidden
            className="animate-gentle-pulse pointer-events-none absolute -top-40 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-primary/[0.14] blur-[120px]"
          />
          <div className="relative size-22 overflow-hidden rounded-3xl border border-primary/30 md:size-30">
            <Image
              src="/hero/the-fire.jpeg"
              alt=""
              fill
              sizes="(min-width: 768px) 120px, 88px"
              className="object-cover"
            />
          </div>
          <SectionHeader
            id={TITLE_ID}
            align="center"
            title="Come home."
            className="relative mt-8 md:mt-10"
          />
          <Lead className="relative mt-8 max-w-xl">
            Start on an ordinary day, before anything feels wrong. Looking after
            your mind is care for you, and for the people who love you. The fire
            is lit. {"The mirror is free, and always will be."}
          </Lead>
          <div className="relative mt-10 grid w-full gap-3 sm:w-auto sm:grid-cols-2">
            <GetAppLink
              className={cn(
                ledgerButton.primary,
                "border border-transparent font-medium sm:px-8"
              )}
            />
            <Link
              href="/#flow"
              className={cn(ledgerButton.secondary, "font-medium sm:px-8")}
            >
              See how it works
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
