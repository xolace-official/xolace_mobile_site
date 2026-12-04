"use client"

import { Star } from "lucide-react"
import { cn } from "@/lib/utils"
import { Marquee } from "@/components/ui/marquee"
import { AppleIcon } from "@/components/socials/apple-icon"
import { GooglePlayIcon } from "@/components/socials/google-play-icon"
import { Body, Section } from "@/components/shared/ledger"

type Review = {
  name: string
  quote: string
  platform: "App Store" | "Google Play"
  rating: number
}

// Real store reviews, quoted word for word. The six that speak to what Xolace does, three from each store; the rest
// (app speed, half-sentences) stay on the stores. No overall rating: too few ratings, and the stores are never averaged.
const reviews: Review[] = [
  {
    name: "Christopher",
    quote:
      "Xolace gave me a space to express myself freely and reflect on my emotions without pressure. I like how calm, simple, and peaceful the experience feels.",
    platform: "Google Play",
    rating: 5,
  },
  {
    name: "Rosiee",
    quote:
      "Just a few days on Xolace and I've realized that I don't really need a lot of words to express myself.",
    platform: "App Store",
    rating: 5,
  },
  {
    name: "Erica",
    quote:
      "I love how Xolace created a safe and comfortable space for me to express myself and feel understood.",
    platform: "Google Play",
    rating: 5,
  },
  {
    name: "Quame",
    quote: "This app really understands me…wow",
    platform: "App Store",
    rating: 5,
  },
  {
    name: "Tormeti",
    quote:
      "Great concept with a meaningful purpose. I like how the app encourages self reflection in a simple and thoughtful way. Looking forward to seeing it grow.",
    platform: "Google Play",
    rating: 5,
  },
  {
    name: "AngryGod404",
    quote:
      "I recently downloaded this app, and I was immediately hooked. The user interface is very nice and easy to navigate.",
    platform: "App Store",
    rating: 5,
  },
]

// Site tokens only (globals.css), never raw palette colours
const avatarColors = [
  "bg-primary/[0.12] text-primary border-primary/20",
  "bg-accent/[0.12] text-accent border-accent/20",
  "bg-chart-2/[0.12] text-chart-2 border-chart-2/20",
  "bg-chart-3/[0.12] text-chart-3 border-chart-3/20",
  "bg-chart-5/[0.12] text-chart-5 border-chart-5/20",
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      role="img"
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const delta = rating - i
        if (delta >= 1) {
          return <Star key={i} className="size-3 fill-primary text-primary" />
        }
        if (delta >= 0.5) {
          return (
            <span key={i} className="relative inline-block size-3">
              <Star
                className="absolute inset-0 size-3 text-primary/25"
                strokeWidth={1.5}
              />
              <span className="absolute inset-0 w-[50%] overflow-hidden">
                <Star className="size-3 fill-primary text-primary" />
              </span>
            </span>
          )
        }
        return (
          <Star key={i} className="size-3 text-primary/25" strokeWidth={1.5} />
        )
      })}
    </div>
  )
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
  const avatarColor = avatarColors[index % avatarColors.length]

  return (
    <figure className="relative flex w-72 flex-col justify-between gap-6 rounded-2xl border border-border/40 bg-card p-6 md:w-80 md:p-8">
      <blockquote>
        <Body className="text-foreground italic">
          &ldquo;{review.quote}&rdquo;
        </Body>
      </blockquote>
      <figcaption className="flex flex-col gap-3">
        <StarRating rating={review.rating} />
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div
              aria-hidden
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full border text-[10px] font-medium",
                avatarColor
              )}
            >
              {initials}
            </div>
            {/* Foreground, not muted: on the card muted measured 4.44:1, under the 4.5:1 small-text minimum */}
            <span className="text-ui-sm text-foreground">{review.name}</span>
          </div>
          {review.platform === "App Store" ? (
            <AppleIcon className="size-4 shrink-0 text-muted-foreground" />
          ) : (
            <GooglePlayIcon className="size-4 shrink-0 text-muted-foreground" />
          )}
          <span className="sr-only">Review on {review.platform}</span>
        </div>
      </figcaption>
    </figure>
  )
}

// "What they found.": real people, after trust. The two rows scroll edge to edge (Section's fullBleed) while the
// header keeps the page width.
export function TestimonialsSection() {
  const firstRow = reviews.slice(0, Math.ceil(reviews.length / 2))
  const secondRow = reviews.slice(Math.ceil(reviews.length / 2))

  return (
    <Section
      id="reviews"
      width="landing"
      fullBleed
      className="overflow-hidden bg-xo-surface-lowest"
      title="What they found."
      description="Real reviews, word for word, from the App Store and Google Play."
      backdrop={
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 select-none"
        >
          <div className="animate-gentle-pulse absolute -top-32 right-1/4 h-[600px] w-[600px] rounded-full bg-primary/[0.06] blur-[150px]" />
          <div className="animate-gentle-pulse absolute bottom-0 left-1/4 h-[500px] w-[500px] rounded-full bg-accent/[0.04] blur-[130px] [animation-delay:3s]" />
        </div>
      }
    >
      <div className="relative">
        {/* repeat 4: three cards a row must still overrun a 1920px screen */}
        <Marquee
          pauseOnHover
          repeat={4}
          className="[--duration:55s] [--gap:1rem]"
        >
          {firstRow.map((review, i) => (
            <ReviewCard key={review.name} review={review} index={i} />
          ))}
        </Marquee>
        <Marquee
          reverse
          pauseOnHover
          repeat={4}
          className="mt-4 [--duration:48s] [--gap:1rem]"
        >
          {secondRow.map((review, i) => (
            <ReviewCard
              key={review.name}
              review={review}
              index={i + firstRow.length}
            />
          ))}
        </Marquee>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-linear-to-r from-xo-surface-lowest" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-linear-to-l from-xo-surface-lowest" />
      </div>
    </Section>
  )
}
