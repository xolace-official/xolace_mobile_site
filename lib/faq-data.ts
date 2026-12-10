import {
  Gem,
  Layers,
  Lock,
  Music,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"
import { getCrisisTier } from "@/lib/crisis-resources"
import {
  billingSummary,
  pieceCredits,
  piecePrice,
  plusPrices,
  type PieceCredits,
  type PlusPrice,
} from "@/lib/pricing"

// Wording settled in #31 and checked against docs/xolace.md §7, §9, §11 and xolace-technical.md §8.
// /faq, the landing FAQ and the FAQPage JSON-LD all render this array, so schema and text can't drift.

export type FaqLink = { text: string; href: string }

// The crisis lines are the only regional part of the FAQ: the global tier in the HTML and JSON-LD,
// swapped in the browser like /safety.
export type FaqCrisisLines = { crisisLines: true }

export type FaqSegment = string | FaqLink | FaqCrisisLines

export type FaqItem = {
  id: string
  question: string
  answer: FaqSegment[]
}

export type FaqCategory = {
  id: string
  label: string
  // Shown beside the topic on /faq
  icon: LucideIcon
  items: FaqItem[]
}

const credits = (n: number) => n.toLocaleString("en-US")

export function buildFaqCategories(
  price: PlusPrice = plusPrices.global,
  pieces: PieceCredits = pieceCredits
): FaqCategory[] {
  const monthly = billingSummary(price, "monthly").amount
  const annual = billingSummary(price, "annual").amount
  const shortestS = pieces.lengthsS[0]
  const longestS = pieces.lengthsS[pieces.lengthsS.length - 1]

  return [
    {
      id: "getting-started",
      label: "Getting started",
      icon: Rocket,
      items: [
        {
          id: "what",
          question: "What is Xolace?",
          answer: [
            "Xolace helps you put what you're feeling into words while it's still small, understand what's underneath it, and notice what keeps coming back. It checks back on you after something heavy and points you to support that fits, from tools in the app to a trained peer listener, someone you trust, or clinical care.",
          ],
        },
        {
          id: "therapy",
          question: "Is this therapy?",
          answer: [
            "No. Xolace sits in the space before therapy and doesn't diagnose or treat anything; read ",
            { text: "what Xolace is not", href: "/safety#not" },
            ".",
          ],
        },
        {
          id: "who",
          question: "Who is it for?",
          answer: [
            "Anyone looking after their mind, on a hard day or an ordinary one, who wants to catch what they're feeling early, before it builds. The one moment it isn't built for is a crisis; if that's you, ",
            { text: "get help now", href: "/safety#crisis" },
            ".",
          ],
        },
        {
          id: "account",
          question: "Do I need an account?",
          answer: [
            "Yes. Signing in lets Xolace remember what you've shared, notice what keeps coming up, and check back on you.",
          ],
        },
        {
          id: "age",
          question: "How old do I need to be?",
          answer: [
            "You need to be 13 or older, and Xolacer chats and letters are for people 18 and over. The app asks your date of birth before you open either one; ",
            { text: "our age policy", href: "/safety#age" },
            " says more.",
          ],
        },
        {
          id: "outside-ghana",
          question: "Does it work outside Ghana?",
          answer: [
            "Yes. Xolace is on iOS and Android and works anywhere, and its crisis screen links to help wherever you are; ",
            { text: "see what it shows", href: "/safety#crisis" },
            ".",
          ],
        },
      ],
    },
    {
      id: "how-it-works",
      label: "How it works",
      icon: Layers,
      items: [
        {
          id: "mirror",
          question: "What is a Mirror?",
          answer: [
            'You say what\'s going on, and Xolace writes back a short reflection of what it hears underneath. If it\'s off, say "Not quite" or "Say more" and it tries again, up to twice.',
          ],
        },
        {
          id: "after-mirror",
          question: "What happens after the Mirror?",
          answer: [
            "You can sit with a short exercise, read how others put the same feeling into words, or close. After a heavy session, Xolace checks back on you later, and with Plus it builds a few small steps for your day.",
          ],
        },
        {
          id: "kindling",
          question: "What is Kindling?",
          answer: [
            "After a heavy session, Kindling builds three or four small steps for your day from what you said, each with the reason it's there. It's part of ",
            { text: "Xolace Plus", href: "/pricing" },
            ".",
          ],
        },
        {
          id: "vent",
          question: "What is Vent?",
          answer: [
            "A place to say it out loud, where Xolace listens and answers without advising. We don't store a transcript or your audio.",
          ],
        },
        {
          id: "speak",
          question: "Can I speak instead of type?",
          answer: [
            "Yes: speak your reflection and it's turned into text, or talk it through out loud with Ember, your companion. Every Mirror can be played aloud too, if you'd rather listen.",
          ],
        },
      ],
    },
    {
      // The app's Help link on the Pieces composer opens /faq#pieces. Checked against the app's code on 2026-12-10:
      // prices in lib/pricing.ts, the rest in its Pieces feature (copy.ts, menu-items.ts) and backend (failure.ts,
      // pieces.ts remove, erasure.ts).
      id: "pieces",
      label: "Pieces",
      icon: Music,
      items: [
        {
          id: "piece",
          question: "What is a piece?",
          answer: [
            "A short piece of music Xolace makes for you, so what you're feeling becomes something you can listen to. Describe what you'd like to hear, keep it instrumental or add lyrics, and choose how long it runs.",
          ],
        },
        {
          id: "piece-credits",
          question:
            "How many credits does a piece cost, and do I get them back if it fails?",
          answer: [
            `Each minute of music costs ${credits(pieces.perMinute)} credits, from ${credits(piecePrice(shortestS, pieces))} for a ${shortestS}-second piece to ${credits(piecePrice(longestS, pieces))} for the longest, paid from the `,
            { text: "credits that come with Free and Plus", href: "/pricing" },
            ". If a piece doesn't come through, your credits come back, and words Xolace can't make a piece from cost nothing.",
          ],
        },
        {
          id: "piece-lyrics",
          question: "Can I use my own lyrics?",
          answer: [
            "Yes: turn on Lyrics and write your own, or tap Draft for me and Xolace drafts some for free. Your description and lyrics go to our music partner to make the piece, and it can't use the names of artists, songs or labels, or lines from existing songs.",
          ],
        },
        {
          id: "piece-listen",
          question: "Who can hear my piece?",
          answer: [
            "Only you, its maker: a piece stays in your account, and there's no way to share one yet.",
          ],
        },
        {
          id: "piece-delete",
          question: "Can I download or delete a piece?",
          answer: [
            "You can't download one yet: you play your pieces in the app, and each stays yours until you delete it or your account. To delete a piece, tap ⋯ on it and choose Delete; it's gone for good, and its credits don't come back.",
          ],
        },
      ],
    },
    {
      id: "free-and-plus",
      label: "Free and Plus",
      icon: Gem,
      items: [
        {
          id: "free",
          question: "Is Xolace free?",
          answer: [
            "Yes: putting what you feel into words and getting your Mirror is free, always, within fair-use limits. ",
            { text: "Xolace Plus", href: "/pricing" },
            " adds support set up for your day, a clearer view of what's building, and every reflection you've ever written.",
          ],
        },
        {
          id: "plus-cost",
          question: "What does Plus cost?",
          answer: [
            `Xolace Plus is ${monthly} a month or ${annual} a year in the US; the stores set each country's price, so yours may be a little higher or lower, and taxes may apply. See `,
            { text: "pricing", href: "/pricing" },
            ".",
          ],
        },
        {
          id: "trial",
          question: "How does the free trial work?",
          answer: [
            `The yearly plan starts with a ${price.trialDays}-day free trial. Cancel anytime in your App Store or Google Play subscription settings, and if you cancel before the trial ends you won't be charged.`,
          ],
        },
        {
          id: "crisis-plus",
          question: "Is crisis support behind Plus?",
          answer: [
            "Never. Crisis resources are there for everyone, on Free and on Plus.",
          ],
        },
      ],
    },
    {
      id: "privacy",
      label: "Privacy and your data",
      icon: Lock,
      items: [
        {
          id: "share",
          question: "What happens to what I share?",
          answer: [
            "Your reflections are private by default, and nothing containing your words is shown to anyone else unless you choose to share it. Xolace keeps your history so it can remember you, and you can set it to auto-delete after six months or a year.",
          ],
        },
        {
          id: "sell-train",
          question: "Do you sell my data or train AI on it?",
          answer: [
            "No. There are no ads, we never sell or license your data, and we don't train AI on your words; the AI services that write your Mirror receive your text to do that.",
          ],
        },
        {
          id: "voice",
          question: "What happens to my voice?",
          answer: [
            "When you speak a reflection, it's turned into text and kept like anything you type. In Vent, we don't store a transcript or your audio.",
          ],
        },
        {
          id: "delete",
          question: "Can I delete my data?",
          answer: [
            "Yes: in the app, go to Settings, then Privacy & Data, to delete all your data or your whole account. Some records are handled separately, such as those at our sign-in, subscription and analytics services and reflections you shared anonymously, so ",
            { text: "contact us", href: "mailto:support@xolaceinc.com" },
            " about those.",
          ],
        },
      ],
    },
    {
      id: "safety",
      label: "Safety",
      icon: ShieldCheck,
      items: [
        {
          id: "crisis",
          question: "What if I'm in crisis?",
          answer: [
            `Xolace isn't a crisis service, but you can talk to someone now: `,
            { crisisLines: true },
            ".",
          ],
        },
        {
          id: "heavier",
          question: "What if what I feel gets heavier?",
          answer: [
            "At the end of a session you can say how you're feeling, and Xolace checks in with you later, sooner after a heavier session. Read ",
            { text: "how Xolace keeps you safe", href: "/safety" },
            ".",
          ],
        },
        {
          id: "xolacers",
          question: "Who are Xolacers?",
          answer: [
            "Real people you can talk to, on Free and Plus: volunteer peer listeners trained by a partner organisation, not therapists, each vetted in person by our founders and supervised by our team. In a chat you can report or block anyone, and ",
            { text: "our safety page", href: "/safety#xolacers" },
            " says more.",
          ],
        },
      ],
    },
  ]
}

export const faqCategories = buildFaqCategories()

// Plain text of an answer, the way the server HTML reads before the region swap.
export function faqAnswerText(item: FaqItem): string {
  return item.answer
    .map((segment) => {
      if (typeof segment === "string") return segment
      if ("href" in segment) return segment.text
      return getCrisisTier("global")
        .lines.map((line) => `${line.label}, ${line.display}`)
        .join("; ")
    })
    .join("")
}

export function faqJsonLd(categories: FaqCategory[] = faqCategories) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: categories
      .flatMap((c) => c.items)
      .map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: faqAnswerText(item) },
      })),
  }
}

// The six the home page shows, in this order: what people ask before they download. The rest live on /faq.
export const HOME_FAQ_IDS = [
  "therapy",
  "who",
  "free",
  "account",
  "share",
  "crisis",
] as const

export function homeFaqItems(categories: FaqCategory[] = faqCategories) {
  const byId = new Map(categories.flatMap((c) => c.items).map((i) => [i.id, i]))
  return HOME_FAQ_IDS.map((id) => {
    const item = byId.get(id)
    if (!item) throw new Error(`Home FAQ item "${id}" is missing from faq-data`)
    return item
  })
}
