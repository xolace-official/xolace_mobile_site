import {
  BadgeCheck,
  BookHeart,
  BookOpen,
  Briefcase,
  Download,
  FileText,
  Flame,
  Gem,
  Handshake,
  Heart,
  HeartHandshake,
  Info,
  Library,
  LifeBuoy,
  MessageCircleQuestion,
  Newspaper,
  ScanFace,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Users,
  Wind,
  Megaphone,
  type LucideIcon,
} from "lucide-react"
import { WHITEPAPER_URL } from "@/lib/links"

export type NavLink = {
  href: string
  label: string
  // Shown in dropdowns and in the phone menu; the desktop bar shows top-level links as text only
  icon?: LucideIcon
  // Opens in a new tab: other sites, and files like the whitepaper PDF
  external?: boolean
  // The page isn't built yet: listed with a "Soon" label and goes nowhere. Delete the flag when the page ships.
  soon?: boolean
}

// An entry with `children` renders as a dropdown with an arrow; anything else is a plain link
export type NavGroup = {
  label: string
  // Shown in the phone menu only, like the top-level link icons
  icon?: LucideIcon
  children: NavLink[]
}
export type NavEntry = NavLink | NavGroup

export function isNavGroup(entry: NavEntry): entry is NavGroup {
  return "children" in entry
}

export const PRIMARY_NAV: NavEntry[] = [
  {
    label: "Product",
    icon: Sparkles,
    children: [
      { href: "/mirror", label: "The Mirror", icon: ScanFace, soon: true },
      { href: "/kindling", label: "Kindling", icon: Flame, soon: true },
      { href: "/xolacers", label: "Xolacers", icon: Users, soon: true },
      { href: "/lantern", label: "Lantern", icon: BookOpen, soon: true },
      { href: "/vent", label: "Vent", icon: Wind, soon: true },
      { href: "/pricing", label: "Xolace Plus", icon: Gem },
    ],
  },
  {
    label: "Community",
    icon: HeartHandshake,
    children: [
      {
        href: "https://ambassador.xolaceinc.com",
        label: "Ambassadors",
        icon: BadgeCheck,
        external: true,
      },
      { href: "/support-us", label: "Support Xolace", icon: Heart },
      {
        href: "/partners",
        label: "Partner with us",
        icon: Handshake,
        soon: true,
      },
      { href: "/careers", label: "Careers", icon: Briefcase, soon: true },
    ],
  },
  {
    label: "About",
    icon: Info,
    children: [
      { href: "/about", label: "Our story", icon: BookHeart },
      { href: "/manifesto", label: "Our approach", icon: ScrollText },
      { href: "/safety", label: "Safety & privacy", icon: ShieldCheck },
      { href: "/press", label: "Press", icon: Megaphone },
    ],
  },
  {
    label: "Resources",
    icon: Library,
    children: [
      // read.xolaceinc.com isn't serving pages yet
      {
        href: "https://read.xolaceinc.com",
        label: "Journal",
        icon: Newspaper,
        external: true,
        soon: true,
      },
      { href: "/faq", label: "FAQ", icon: MessageCircleQuestion },
      { href: "/support", label: "Help & support", icon: LifeBuoy },
      {
        href: WHITEPAPER_URL,
        label: "Whitepaper",
        icon: FileText,
        external: true,
      },
    ],
  },
]

export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function isGroupActive(pathname: string, group: NavGroup) {
  return group.children.some(
    (child) => !child.soon && isActivePath(pathname, child.href)
  )
}

// The last row of the phone menu (the bar itself has no download button). On iPhone/iPad and Android the row
// links straight to the visitor's store instead (lib/store.ts); this href is the fallback for every other device.
export const GET_APP_LINK: NavLink = {
  href: "/#download",
  label: "Get the app",
  icon: Download,
}

// Every link in the bar and its dropdowns, flattened
const NAV_LINKS: NavLink[] = PRIMARY_NAV.flatMap((e) =>
  isNavGroup(e) ? e.children : [e]
)

// A footer link is the nav's own entry, so a page has one name everywhere; a missing href fails at build time
function fromNav(href: string): NavLink {
  const link = NAV_LINKS.find((l) => l.href === href)
  if (!link || link.soon) throw new Error(`No live nav link for ${href}`)
  return link
}

export type FooterLink = NavLink & { getApp?: true }

// The footer's three columns (chosen 2026-12-05). Pages come from PRIMARY_NAV; only legal pages and emails are footer-only
export const FOOTER_NAV: { label: string; links: FooterLink[] }[] = [
  {
    label: "Xolace",
    links: [
      { ...GET_APP_LINK, getApp: true },
      fromNav("/pricing"),
      fromNav("/about"),
      fromNav("/manifesto"),
      fromNav("/safety"),
    ],
  },
  {
    label: "Help",
    links: [
      fromNav("/faq"),
      fromNav("/support"),
      fromNav(WHITEPAPER_URL),
      fromNav("/press"),
      fromNav("https://ambassador.xolaceinc.com"),
      fromNav("/support-us"),
    ],
  },
  {
    label: "Legal & contact",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "mailto:hello@xolaceinc.com", label: "hello@xolaceinc.com" },
      { href: "mailto:press@xolaceinc.com", label: "press@xolaceinc.com" },
      { href: "mailto:support@xolaceinc.com", label: "support@xolaceinc.com" },
    ],
  },
]
