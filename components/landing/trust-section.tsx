"use client"

import Link from "next/link"
import Image from "next/image"
import { m as motion } from "motion/react"
import {
  ArrowRight,
  Ban,
  EyeOff,
  FileText,
  Lock,
  ShieldCheck,
  UserX,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { WHITEPAPER_URL } from "@/lib/links"
import {
  Body,
  CardHeading,
  Section,
  ledgerButton,
} from "@/components/shared/ledger"
import { Reveal } from "@/components/shared/reveal"

const ease = [0.16, 1, 0.3, 1] as const

type Promise = {
  title: string
  description: string
  image: string
  Icon: LucideIcon
}

// Only what docs/xolace.md §9 and §11 say is true today. Deletion and AI training stay off until §9 gaps 7–10 close.
const promises: Promise[] = [
  {
    title: "Private by default",
    description:
      "No one else sees your reflections unless you choose to share one.",
    image: "/trust-section/01_private_by_design.svg",
    Icon: Lock,
  },
  {
    title: "Shared only if you choose",
    description:
      "Nothing with your words in it reaches anyone else unless you agree to it.",
    image: "/trust-section/02_anonymous_always.svg",
    Icon: EyeOff,
  },
  {
    title: "No followers, no feed",
    description: "There is nothing to perform here.",
    image: "/trust-section/03_no_followers_no_feed.svg",
    Icon: UserX,
  },
  {
    title: "No ads, no data sold",
    description: "Ever. The trust is the product.",
    image: "/trust-section/04_no_ads_no_data_sold.svg",
    Icon: Ban,
  },
]

function PromiseCard({ promise, index }: { promise: Promise; index: number }) {
  const { Icon } = promise
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease }}
    >
      <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-2xl">
        <Image
          src={promise.image}
          alt=""
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
      <div className="flex items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background/60">
          <Icon className="size-4 text-foreground/70" strokeWidth={1.5} />
        </div>
        <CardHeading>{promise.title}</CardHeading>
      </div>
      <Body className="mt-4">{promise.description}</Body>
    </motion.div>
  )
}

// The crisis check, in the one colour the site keeps for crisis help (accent). It runs before every reflection
// (docs/xolace.md §9), so it belongs with the promises rather than inside the app tour.
function CrisisCheck() {
  return (
    <Reveal className="mt-8 md:mt-12">
      <div className="flex flex-col gap-4 rounded-2xl border border-accent/25 bg-accent/[0.06] p-6 sm:flex-row sm:items-start sm:gap-6 md:p-8">
        <ShieldCheck
          aria-hidden
          className="size-6 shrink-0 text-accent"
          strokeWidth={1.5}
        />
        <div className="flex flex-col gap-4">
          <CardHeading>Checked before anything is written back.</CardHeading>
          <Body className="max-w-2xl">
            Every word is checked for risk first. If it looks like a crisis, you
            see real help instead of a reflection, and Kindling steps aside.
          </Body>
          <Link href="/safety" className={cn(ledgerButton.link, "self-start")}>
            How safety works
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </Reveal>
  )
}

// "Safe to be honest.": trust, after the app tour. Only what docs/xolace.md §9 and §11 say is true today.
export function TrustSection() {
  return (
    <Section
      id="trust"
      width="default"
      className="overflow-hidden"
      title="Safe to be honest."
      description="Private by default, checked for safety before anything is written back, and never sold."
    >
      {/* Same pair as the hero: the main action, then a neutral secondary */}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          href="/privacy"
          className={cn(
            ledgerButton.primary,
            "border border-transparent font-medium"
          )}
        >
          Our privacy promise
        </Link>
        <a
          href={WHITEPAPER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(ledgerButton.secondary, "font-medium")}
        >
          <FileText aria-hidden className="size-4" strokeWidth={1.5} />
          Read the Xolace whitepaper
        </a>
      </div>

      {/* 2x2 reads more balanced for four items than 3+1 */}
      <div className="mt-12 grid grid-cols-1 gap-12 md:mt-16 lg:grid-cols-2 lg:gap-x-8">
        {promises.map((p, i) => (
          <PromiseCard key={p.title} promise={p} index={i} />
        ))}
      </div>

      <CrisisCheck />
    </Section>
  )
}
