import {
  Ban,
  Eye,
  EyeOff,
  Flag,
  Gem,
  GraduationCap,
  Handshake,
  LifeBuoy,
  Mic,
  PenLine,
  ShieldCheck,
  Siren,
  Sparkles,
  Stethoscope,
  Sunrise,
  UserCheck,
  type LucideIcon,
} from "lucide-react"

// Every statement /safety makes, with where it comes from. Copied from the prototype's claims file (ticket #27);
// the held claims were settled in ticket #30. Never add a claim without a source, and never claim clinical review (lib/site-copy.test.ts bans the phrase).
export type Claim = {
  id: string
  text: string
  source: string
  // A few words and an icon for the drawn version of the claim; the full text is always on the page too
  label?: string
  icon?: LucideIcon
  // Xolacers only: what happens before someone gets the role, and what guards every chat
  group?: "role" | "chat"
}

export type TopicId = "check" | "crisis" | "xolacers" | "age" | "not"

export type Topic = {
  id: TopicId
  title: string
  lead: string
  claims: Claim[]
}

export type SafetyLevel = { name: string; does: string }

export const SAFETY_LEVELS: SafetyLevel[] = [
  { name: "None", does: "A normal session." },
  { name: "Gentle", does: "A normal session, written with more care." },
  {
    name: "Elevated",
    does: "The mirror still comes back. Kindling makes no suggestions.",
  },
  {
    name: "Crisis",
    does: "The reflection comes back, then help comes first. The moment is recorded.",
  },
]

export const TOPICS: Topic[] = [
  {
    id: "check",
    title: "Every message is checked first",
    lead: "Before Xolace writes anything back, what you wrote is screened by a set of safety rules and an outside moderation service.",
    claims: [
      {
        id: "check-every",
        label: "Each time you add more",
        icon: PenLine,
        text: "Every reflection is checked before the AI responds, including each time you add more.",
        source: "technical §3",
      },
      {
        id: "check-levels",
        text: "The check gives one of four levels: none, gentle, elevated or crisis.",
        source: "xolace.md §9",
      },
      {
        id: "check-survivor",
        label: "Getting through isn’t danger",
        icon: Sunrise,
        text: "Stories about getting through something hard are recognised, and not mistaken for danger right now.",
        source: "xolace.md §8",
      },
      {
        id: "check-vent",
        label: "Vent too",
        icon: Mic,
        text: "Vent, the voice space, has its own crisis check.",
        source: "xolace.md §9",
      },
      {
        id: "check-standdown",
        label: "Safety leads",
        icon: ShieldCheck,
        text: "When the level is elevated or crisis, Xolace stops suggesting support tools. Safety leads.",
        source: "xolace.md §9",
      },
    ],
  },
  {
    id: "crisis",
    title: "What happens at crisis",
    lead: "Xolace is not a crisis service. When a message reads as crisis, it still reflects it back, then puts real crisis lines in front of the person.",
    claims: [
      {
        id: "crisis-checked",
        text: "What you wrote is checked before anything comes back.",
        source: "technical §3",
      },
      {
        id: "crisis-screen",
        text: "At crisis, the reflection is followed by a card offering help: who you can talk to, a breath first, or not right now.",
        source:
          "app screens, 2026-12-05 (founder-confirmed); xolace.md §8 still says the session is replaced",
      },
      {
        id: "crisis-recorded",
        label: "Recorded",
        icon: Flag,
        text: "The moment is recorded.",
        source: "technical §8",
      },
      {
        id: "crisis-free",
        label: "Never behind Plus",
        icon: Gem,
        text: "Crisis resources are never behind Xolace Plus.",
        source: "xolace.md §11",
      },
      {
        id: "crisis-memory",
        label: "Saved without its words",
        icon: EyeOff,
        text: "A crisis session is saved without its words, and never shared with anyone.",
        source: "technical §4, §8",
      },
      {
        id: "crisis-app-lines",
        text: "During a session, the help card lists Xolace Support, lines for Ghana and a link to find a crisis centre anywhere.",
        source: "#30 claim 2; app screens, 2026-12-05",
      },
      {
        id: "crisis-get-help",
        text: "Get help now, in the app, puts your emergency number first, then lines for your country. It starts with your phone's region, and you can pick another of 10 countries.",
        source: "#30 claim 2; app screens, 2026-12-05",
      },
    ],
  },
  {
    id: "xolacers",
    title: "Xolacers: the people you can talk to",
    lead: "Xolacers are trained peer listeners who volunteer to offer support to people on Xolace. They aren't therapists or clinical counsellors.",
    claims: [
      {
        id: "x-nosignup",
        label: "Given, never taken",
        icon: UserCheck,
        group: "role",
        text: "No one can make themselves a Xolacer. Only our team can give someone that role.",
        source: "xolace.md §9",
      },
      {
        id: "x-trained",
        label: "Trained",
        icon: GraduationCap,
        group: "role",
        text: "Xolacers are trained by a partner organisation.",
        source: "xolace.md §9, #30 claim 3",
      },
      {
        id: "x-vetted",
        label: "Met in person",
        icon: Handshake,
        group: "role",
        text: "Each Xolacer has met the founders in person before getting the role.",
        source: "#30 claim 4",
      },
      {
        id: "x-supervision",
        label: "Supervised",
        icon: Eye,
        group: "role",
        text: "Our team supervises Xolacers and stays in touch with them.",
        source: "#30 claim 6",
      },
      {
        id: "x-moderation",
        label: "Checked",
        icon: ShieldCheck,
        group: "chat",
        text: "AI checks Xolacer chats for harassment, spam and people sharing contact details. It checks each message after it is sent.",
        source: "xolace.md §9 gap 5",
      },
      {
        id: "x-crisiscard",
        label: "Crisis card",
        icon: LifeBuoy,
        group: "chat",
        text: "If a message in a chat signals crisis, a card with support is posted into the chat.",
        source: "technical §8",
      },
      {
        id: "x-verdict",
        label: "Verdict only",
        icon: EyeOff,
        group: "chat",
        text: "We keep only the check's verdict, not the message.",
        source: "technical §8",
      },
      {
        id: "x-report",
        label: "Report or block",
        icon: Ban,
        group: "chat",
        text: "In a Xolacer chat, either person can report or block the other. Blocking is permanent.",
        source: "#30 claim 5",
      },
    ],
  },
  {
    id: "age",
    title: "Age",
    lead: "Xolace is for people aged 13 and over.",
    claims: [
      {
        id: "age-13",
        text: "You must be 13 or older to use Xolace.",
        source: "map Notes (age policy), #30 claim 8",
      },
      {
        id: "age-18chat",
        text: "Talking with Xolacers and sending letters is for people 18 and over. The app won't open them for anyone younger.",
        source:
          "app code, 2026-12-07: age/gate.ts requireAdult on xolacerChat and letters",
      },
      {
        id: "age-range",
        text: "Before you talk to a Xolacer or send a letter, the app asks your date of birth.",
        source:
          "app code, 2026-12-07: connect/age-gate (the sign-up age range is no longer read)",
      },
    ],
  },
  {
    id: "not",
    title: "What Xolace is not",
    lead: "Being clear about this is part of keeping people safe.",
    claims: [
      {
        id: "not-therapy",
        label: "Therapy",
        icon: Stethoscope,
        text: "Xolace is not therapy, and it does not diagnose anything.",
        source: "xolace.md §1, §10",
      },
      {
        id: "not-crisis",
        label: "A crisis service",
        icon: Siren,
        text: "It is not a crisis service. If you are in danger, call your local emergency number.",
        source: "xolace.md §9",
      },
      {
        id: "not-invent",
        label: "Made-up advice",
        icon: Sparkles,
        text: "The AI does not invent advice. Support comes from a set of tools we built, and the AI routes you to them.",
        source: "xolace.md §6",
      },
      {
        id: "not-clinical",
        text: "No clinician reviews Xolace yet. The founders review every support tool and how the AI behaves.",
        source: "xolace.md §9 gap 3",
      },
    ],
  },
]

export type Gap = Claim

// Change this list in the same session that closes a gap. When the crisis email alert ships, drop
// "crisis-alert" and change its claim to "Our team is alerted when someone reaches crisis." (#30 claim 1).
export const GAPS: Gap[] = [
  {
    id: "crisis-alert",
    text: "Our team isn't alerted automatically when someone reaches crisis yet. The person still sees crisis lines straight away.",
    source: "#30 claim 1",
  },
  {
    id: "app-lines",
    text: "During a session, the crisis card lists Ghana lines and a link to find help anywhere. Get help now, one tap away, has lines for 10 countries.",
    source:
      "app code, 2026-12-07: ai/safeguard.ts CRISIS_RESOURCES is still Ghana-only; the session help button opens Get help now",
  },
  {
    id: "clinician",
    text: "No clinician reviews our support tools yet.",
    source: "xolace.md §9 gap 3",
  },
  {
    id: "chat-after",
    text: "Chat messages are checked after they are sent, not before.",
    source: "xolace.md §9 gap 5",
  },
]

export function getTopic(id: TopicId): Topic {
  const topic = TOPICS.find((t) => t.id === id)
  if (!topic) throw new Error(`Unknown safety topic: ${id}`)
  return topic
}

export type CrisisScreen = {
  id: string
  // The step's title on /safety, and the claim its text comes from
  title: string
  claimId: string
  src: string
  alt: string
}

// Real app screens (public/crisis, captured 2026-12-05 on a test account), in the order a crisis moment goes
export const CRISIS_FLOW: CrisisScreen[] = [
  {
    id: "thinking",
    title: "It takes it in.",
    claimId: "crisis-checked",
    src: "/crisis/thinking.jpg",
    alt: "The app's Thinking screen: “Taking this in…” under the words someone wrote.",
  },
  {
    id: "heard",
    title: "It reflects, then offers help.",
    claimId: "crisis-screen",
    src: "/crisis/heard.jpg",
    alt: "The mirror's reflection, then a card that says “I hear you.” with three choices: Show me who I can talk to, Breathe with me first, and Not right now.",
  },
  {
    id: "answers",
    title: "People who answer.",
    claimId: "crisis-app-lines",
    src: "/crisis/who-answers.jpg",
    alt: "“People who answer”: Xolace Support by email, Ghana's Mental Health Authority and emergency line to call, and a link to find a local crisis centre.",
  },
]

export const GET_HELP_SCREEN = {
  src: "/crisis/get-help-now.jpg",
  alt: "The app's Get help now page: the emergency number first, then crisis lines for the chosen country, with a menu to pick another.",
}

// What the Get help now screen shows, split from the "crisis-get-help" claim; `top` places each pin on the screen (% of the frame)
export const GET_HELP_POINTS: {
  id: string
  label: string
  text: string
  top: string
}[] = [
  {
    id: "emergency",
    label: "Emergency first",
    text: "Your emergency number is the first thing on the page.",
    top: "31%",
  },
  {
    id: "country",
    label: "Your country",
    text: "It starts with your phone's region, and you can pick another of 10 countries.",
    top: "40%",
  },
  {
    id: "lines",
    label: "Lines to call",
    text: "Then the crisis lines for that country.",
    top: "60%",
  },
]

// Section ids on /safety; lib/faq-data.ts links to the topic ones (#crisis, #age…)
export const CHECK_ID: TopicId = "check"
export const GAPS_ID = "gaps"
