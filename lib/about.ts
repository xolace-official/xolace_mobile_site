import { Mail, Newspaper, type LucideIcon } from "lucide-react"

// The founder letter on /about, in Nathaniel's words
export const FOUNDER_LETTER = {
  opening: "Just hear me rant for a bit.",
  paragraphs: [
    "We never set out to build anything in health. Anything but that. We were building social products, and Xolace started as a side project: an anonymous social space, one idea among many.",
    "We kept looking outward for ideas and ignored what was right in front of us. School and life were weighing on us too, just never badly enough to take seriously, so it was easy to brush off. And health felt off-limits: too hard, especially where we live, where mental health barely gets talked about.",
    "Then you watch someone you care about go through it. You look for something, anything, to help them, and nothing fits. You feel powerless. That changes you. It changed us.",
    "After that, hard stopped mattering. We weren't going to feel that helpless again, for ourselves or for the people closest to us. So we built it for them first. Our own campfire.",
    "Somewhere along the way we realised it worked best on ordinary days, catching what was building while it was still small. That shouldn't stay ours.",
    "So here it is. We're sharing that campfire with you, and we're glad you're here.",
  ],
} as const

export type ContactLine = {
  label: string
  email: string
  text: string
  // The button's words: says what tapping the card does
  action: string
  icon: LucideIcon
}

// The two inboxes /about offers; no form, just email
export const ABOUT_CONTACTS: ContactLine[] = [
  {
    label: "Press",
    email: "press@xolaceinc.com",
    text: "Feature stories, interviews, asset requests.",
    action: "Email the press team",
    icon: Newspaper,
  },
  {
    label: "General",
    email: "hello@xolaceinc.com",
    text: "Partnerships, questions, anything else.",
    action: "Email us",
    icon: Mail,
  },
]
