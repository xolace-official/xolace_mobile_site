import {
  BellRing,
  Droplets,
  Feather,
  Hourglass,
  Megaphone,
  MessageCircleOff,
  Rss,
  ShieldCheck,
  ShieldOff,
  Sparkles,
  Stethoscope,
  Sun,
  Sunrise,
  Users,
  type LucideIcon,
} from "lucide-react"

// The manifesto's words, in one place. Copy follows docs/xolace.md (§2 compounding, §4 the two habits, §5 the 80/20).

// The night most people know, told as a lock screen
export const NIGHT_NOTIFICATIONS = [
  "Something is sitting on your chest.",
  "Not “bad enough” for therapy, you tell yourself.",
  "Deal with it tomorrow?",
  "Tomorrow never comes.",
]

export type Door = {
  icon: LucideIcon
  label: string
  title: string
  text: string
}

// The two systems people have for what they feel
export const TWO_DOORS: Door[] = [
  {
    icon: Users,
    label: "Social media",
    title: "Perform it.",
    text: "Post a breakdown and get likes for it. An audience that watches, but doesn’t witness.",
  },
  {
    icon: Stethoscope,
    label: "Therapy",
    title: "Wait until it’s bad.",
    text: "It helps when you can get it. But it’s built for when things are already bad, and you have to have the words.",
  },
]

export type Belief = {
  icon: LucideIcon
  title: string
  text: string
  link?: { text: string; href: string }
}

export const BELIEFS: Belief[] = [
  {
    icon: Sunrise,
    title: "Healing happens in honest moments.",
    text: "It rarely comes in one big breakthrough. It comes in the small act of telling yourself the truth. The moment you spend naming what you feel matters more than you think.",
  },
  {
    icon: Droplets,
    title: "Skincare for your mind.",
    text: "You don’t wait for your skin to get bad before you look after it. Your mind deserves the same small, daily care, whether or not anything is wrong.",
  },
  {
    icon: BellRing,
    title: "Support shouldn’t wait for you to ask.",
    // Follow-up check-ins and memory across sessions, both Shipped in docs/xolace.md
    text: "Reaching out is hardest when you need it most. So Xolace checks back on you after something heavy, and notices when the same thing keeps coming up.",
  },
  {
    icon: Users,
    title: "AI should make people more reachable, not replace them.",
    text: "AI prepares people for each other. What stops us reaching someone is often friction: no words for it, fear of judgment, not knowing who to go to. AI can clear that, so you walk into a conversation already knowing what you want to say.",
  },
  {
    icon: Feather,
    title: "People deserve a place to be human without performing.",
    text: "You are not a brand. You are not an audience. You are not a data point. You are a person carrying something, and you came here because you needed somewhere to set it down. That’s enough.",
  },
  {
    icon: ShieldCheck,
    title: "Safe spaces need structure, not just intention.",
    text: "Anyone can say “this is a safe space.” We build it in: every message is screened before the AI responds, and the AI routes you to support from a sandbox we built. It never invents support. Safety is architecture, not a promise.",
    link: { text: "How Xolace keeps you safe", href: "/safety" },
  },
]

export type NeverLine = { icon: LucideIcon; title: string; text: string }

export const NEVER: NeverLine[] = [
  {
    icon: MessageCircleOff,
    title: "A chatbot therapist.",
    text: "We don’t diagnose. The mirror reflects; it doesn’t prescribe.",
  },
  {
    icon: Rss,
    title: "A social feed.",
    text: "No followers, no likes, nothing to perform for. What you write is yours.",
  },
  {
    icon: Megaphone,
    title: "Showing you ads.",
    text: "Not now. Not ever. Not to someone who just typed something honest.",
  },
  {
    icon: Stethoscope,
    title: "A replacement for therapy.",
    text: "When you need more than Xolace, our job is to get you there sooner, not to hold on to you.",
  },
  {
    icon: ShieldOff,
    title: "Selling your data.",
    text: "Your late-night honesty is not a data point. We’d rather shut down than cross that line.",
  },
  {
    icon: Hourglass,
    title: "Keeping you for the sake of it.",
    text: "Time in the app isn’t a win for us. Come back because it helps.",
  },
]

export const HABITS = [
  {
    icon: Sparkles,
    title: "Reaching early",
    text: "Opening Xolace the moment something feels slightly off, not once it’s grown.",
    note: "How most people start",
  },
  {
    icon: Sun,
    title: "Daily maintenance",
    text: "Checking in when nothing is wrong.",
    note: "Where we hope everyone ends up",
  },
]
