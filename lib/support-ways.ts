import { Heart, Mail, Share2, type LucideIcon } from "lucide-react"

export type SupportWay = {
  number: string
  icon: LucideIcon
  title: string
  text: string
  action: "manifesto" | "share" | "email"
}

// Shared by the landing SupportSection preview and the /support-us cards
export const SUPPORT_WAYS: SupportWay[] = [
  {
    number: "01",
    icon: Heart,
    title: "Believe in the work",
    text: "Read why we built it, follow along, and tell us what's working. A kind word goes a long way for a small team.",
    action: "manifesto",
  },
  {
    number: "02",
    icon: Share2,
    title: "Pass it to someone",
    text: "Share it with someone you've been worried about. It's free, and it checks back on them after something heavy, even on days you can't.",
    action: "share",
  },
  {
    number: "03",
    icon: Mail,
    title: "Help it reach further",
    text: "Funding, partnerships, introductions or skills: if you can help Xolace reach more people earlier, we'd love to hear from you.",
    action: "email",
  },
]
