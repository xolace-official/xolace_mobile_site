"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { m as motion } from "motion/react"
import { billingSummary, plusPrices } from "@/lib/pricing"
import { DownloadButtons } from "@/components/shared/download-buttons"
import { ProductHuntBadge } from "@/components/shared/product-hunt-badge"
import { Section, ledgerButton } from "@/components/shared/ledger"
import { cn } from "@/lib/utils"
import { usePrefersReducedMotion } from "@/hooks/use-media-query"

const ease = [0.16, 1, 0.3, 1] as const
// The section's anchor: the hero's "Get the app" fallback and MobileDownloadBar both use it
const DOWNLOAD_ID = "download"
// The one price on the home page, read from lib/pricing.ts like the pricing page, so the two never disagree
const monthly = billingSummary(plusPrices.global, "monthly").amount
const annual = billingSummary(plusPrices.global, "annual").amount

// "Carry it with you.": the payoff. A full-screen video with the message and the official store badges anchored at
// the bottom; this is the one place the badges appear (plus the phone's bottom bar).
export function LaunchSection() {
  const reduce = usePrefersReducedMotion()
  const [showVideo, setShowVideo] = useState(false)

  useEffect(() => {
    const el = document.getElementById(DOWNLOAD_ID)
    if (!el) return
    // autoPlay forces browsers to fetch the video regardless of the preload hint, so the 5.7 MB file must not be
    // in the DOM at all until the section is about to scroll into view
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowVideo(true)
          observer.disconnect()
        }
      },
      { rootMargin: "600px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Section
      id={DOWNLOAD_ID}
      width="narrow"
      align="center"
      // Column flex pushes the content to the bottom of the full-screen video
      className="flex min-h-screen flex-col justify-end overflow-hidden"
      title="Carry it with you."
      description="Free to download. Putting what you feel into words is free, and always will be."
      backdrop={
        <>
          {showVideo && (
            // Decorative; under reduced motion it shows a still frame instead of looping
            <video
              aria-hidden
              src="/vids/Launch-vid.mp4"
              autoPlay={!reduce}
              muted
              loop={!reduce}
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          {/* Heavier at the bottom so the text stays readable over the video */}
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-background/10"
          />
        </>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15, ease }}
        className="flex flex-col items-center"
      >
        <DownloadButtons align="center" />
        {/* Answers "what does it cost?" at the moment someone decides to download */}
        <p className="mt-6 max-w-md text-center text-ui-sm text-muted-foreground">
          Xolace Plus adds more for {monthly} a month or {annual} a year (US
          price; it varies by country).
        </p>
        <Link href="/pricing" className={cn(ledgerButton.link, "min-h-11")}>
          See what&apos;s included
          <ArrowRight aria-hidden className="size-4" />
        </Link>
        <ProductHuntBadge placement="launch-section" className="mt-6" />
      </motion.div>
    </Section>
  )
}
