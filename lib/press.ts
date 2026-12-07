import { billingSummary, plusPrices } from "@/lib/pricing"
import { founders } from "@/lib/team"

// Everything on /press: the paragraph journalists copy, the facts, and the files. Facts are derived from the
// site's own sources (pricing, team) so the press page never drifts from the rest of the site.

export const PRESS_EMAIL = "press@xolaceinc.com"

export const PRESS_SUMMARY =
  "Xolace is skincare for your mind: an app that helps people catch what they're carrying while it's still small, before it has a name. People put what they feel into words, and Xolace writes back a short reflection of what's underneath, called a Mirror. It checks back on them after something heavy, shows which part of life is getting heavier, and connects them to support the team built, from guided exercises to trained volunteer peer listeners. Free to download on iOS and Android."

const monthly = billingSummary(plusPrices.global, "monthly").amount
const annual = billingSummary(plusPrices.global, "annual").amount

export const PRESS_FACTS: { label: string; value: string }[] = [
  {
    label: "What it is",
    value:
      "An app that helps you catch what's building early, checks back on you, and connects you with people when you need more.",
  },
  {
    label: "What it isn't",
    value: "Not therapy, not a diagnosis, not a crisis service.",
  },
  { label: "Platforms", value: "iOS and Android." },
  {
    label: "Price",
    value: `Free to download. Xolace Plus is ${monthly} a month or ${annual} a year (US; other countries vary).`,
  },
  { label: "Company", value: "XOLACEINC LTD, built in Ghana." },
  {
    label: "Founders",
    value:
      founders.map((f) => `${f.name} (${f.role.split(" &")[0]})`).join(", ") +
      ".",
  },
  {
    label: "Startup programs",
    value: "Claude, ElevenLabs, Google for Startups.",
  },
  { label: "Launched", value: "On Product Hunt, 11 November 2026." },
]

export type PressFile = {
  // What the visitor sees and downloads
  label: string
  href: string
  meta: string
  // What's shown on the page, when it differs from the download (a face-centred crop of a full photo)
  preview?: string
}

export type PressFileGroup = {
  id: "logo" | "screens" | "founders"
  title: string
  note: string
  files: PressFile[]
}

const SCREEN = "App screen · JPG · 720 × 1565"

// Full photo sizes, for the download line; the page shows each founder's square headshot
const PHOTO_SIZE: Record<string, string> = {
  "/founders/Nathan-mini.jpeg": "854 × 1280",
  "/founders/kobby-mini.jpeg": "1067 × 1600",
  "/founders/kwame.jpeg": "832 × 1248",
  "/founders/esomuah.jpeg": "526 × 527",
}

export const PRESS_FILES: PressFileGroup[] = [
  {
    id: "logo",
    title: "Logo",
    note: "PNG, transparent background.",
    files: [
      {
        label: "Wordmark",
        href: "/logo/main-logo.png",
        meta: "PNG · 818 × 305",
      },
      {
        label: "Icon mark",
        href: "/logo/favicon.png",
        meta: "PNG · 455 × 549",
      },
    ],
  },
  {
    id: "screens",
    title: "App screens",
    note: "Real screens from the app. The entries are examples.",
    files: [
      {
        label: "Say it",
        href: "/app-images/caught-early/say-dark.jpg",
        meta: SCREEN,
      },
      {
        label: "The check-in",
        href: "/app-images/caught-early/check-in-dark.jpg",
        meta: SCREEN,
      },
      {
        label: "What's building",
        href: "/app-images/caught-early/steadiness-dark.jpg",
        meta: SCREEN,
      },
      {
        label: "The light left on",
        href: "/app-images/caught-early/return-dark.jpg",
        meta: SCREEN,
      },
    ],
  },
  {
    id: "founders",
    title: "Founders",
    note: "Photos of the four co-founders, JPG.",
    files: founders.flatMap((f) =>
      f.image
        ? [
            {
              label: f.name,
              href: f.image,
              meta: `${f.role} · JPG · ${PHOTO_SIZE[f.image] ?? ""}`.replace(
                / · $/,
                ""
              ),
              preview: f.headshot,
            },
          ]
        : []
    ),
  },
]
