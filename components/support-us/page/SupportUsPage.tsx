"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"
import { m as motion } from "motion/react"
import { SUPPORT_WAYS } from "@/lib/support-ways"
import { ShareXolaceButton } from "@/components/support-us/share-xolace-button"
import { SupportContactDialog } from "@/components/support-us/support-contact-dialog"
import { SCENES, SceneImage } from "@/components/shared/scene-image"
import { cn } from "@/lib/utils"
import {
  Body,
  CardHeading,
  DisplayHeading,
  Lead,
  Section,
  SectionHeader,
  ledgerButton,
} from "@/components/shared/ledger"
import { Reveal } from "@/components/shared/reveal"

const WAYS_ID = "ways-to-help"

// A smooth scroll to the ways to help; the plain #hash link still works before hydration or without JavaScript
function toWays(e: React.MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById(WAYS_ID)
  if (!target) return
  e.preventDefault()
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  target.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  })
  history.replaceState(null, "", `#${WAYS_ID}`)
}

export function SupportUsPage() {
  return (
    <main className="overflow-clip pt-16 md:pt-20">
      {/* The shelter scene, drawn for the dark palette, so the hero is `.dark` in both themes. It runs up under the
          navbar and its bottom edge fades into the page. Desktop: the scene fills the hero behind the words, shaded on the
          left. Phones: the scene is a band above the words. */}
      <section className="dark section-spacing relative -mt-16 overflow-hidden bg-background mask-b-from-[calc(100%-5rem)] text-foreground md:-mt-20 lg:flex lg:min-h-[44rem] lg:flex-col lg:justify-center lg:mask-b-from-[calc(100%-8rem)]">
        <div
          aria-hidden
          className="pointer-events-none relative -mx-4 -mt-16 aspect-[4/3] mask-b-from-60% md:-mt-24 md:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[15%] lg:m-0 lg:aspect-auto lg:mask-none"
        >
          <SceneImage scene={SCENES.shelter} className="object-[65%_50%]" />
          <div className="absolute inset-0 hidden bg-linear-to-r from-background from-5% via-background/80 via-35% to-transparent to-65% lg:block" />
        </div>

        <div className="section-container-landing relative z-10 lg:mt-20">
          <div className="max-w-xl">
            {/* The title and its line are the page's largest text, so they render at once; only the button fades in */}
            <DisplayHeading>Keep the fire going.</DisplayHeading>
            <Lead className="mt-8 max-w-md">
              You do not have to subscribe to Xolace Plus to believe in what we
              are building. Some people help by being here, sharing the idea, or
              helping us take the next step.
            </Lead>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <a
                href={`#${WAYS_ID}`}
                onClick={toWays}
                className={cn(ledgerButton.primary, "min-h-11 font-medium")}
              >
                Find your way in <ArrowRight aria-hidden className="size-4" />
              </a>
              <p className="text-xs text-muted-foreground">
                No Plus plan required.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <Section
        id={WAYS_ID}
        width="landing"
        className="scroll-mt-20 bg-xo-surface-lowest"
        title="Every kind of support gives it another day."
        description="There is no single right way to stand behind an idea. Choose what feels natural to you."
      >
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {SUPPORT_WAYS.map(
            ({ number, icon: Icon, title, text, action }, index) => (
              <li key={title}>
                <Reveal
                  delay={index * 0.08}
                  className="flex h-full flex-col gap-4 rounded-2xl border border-border/60 bg-background p-6 md:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                    </span>
                    <span aria-hidden className="text-xs text-muted-foreground">
                      {number}
                    </span>
                  </div>
                  <CardHeading className="mt-4">{title}</CardHeading>
                  <Body className="flex-1">{text}</Body>
                  {/* A labelled button at rest, not an arrow that only explains itself on hover */}
                  <div className="pt-2">
                    {action === "manifesto" && (
                      <Link
                        href="/manifesto"
                        className={cn(
                          ledgerButton.secondary,
                          "px-5 py-2.5 font-medium"
                        )}
                      >
                        <BookOpen aria-hidden className="size-4" />
                        Read our approach
                      </Link>
                    )}
                    {action === "share" && <ShareXolaceButton />}
                    {action === "email" && <SupportContactDialog compact />}
                  </div>
                </Reveal>
              </li>
            )
          )}
        </ul>
      </Section>

      <Section width="landing" labelledBy="support-close-title">
        {/* Option B: the message beside the mascot (above it, centred, on phones) */}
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
                id="support-close-title"
                title="Want to help us build what comes next?"
                description="We are still early. The people who care enough to reach out will help shape what Xolace becomes."
                className="items-center text-center md:items-start md:text-left"
              />
            </Reveal>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 md:max-w-lg">
              <SupportContactDialog />
              <a
                href="mailto:hello@xolaceinc.com"
                className={cn(ledgerButton.secondary, "font-medium")}
              >
                hello@xolaceinc.com
              </a>
            </div>
          </div>
        </div>
      </Section>
    </main>
  )
}
