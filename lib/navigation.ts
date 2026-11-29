import {
  BookOpen,
  Download,
  FileText,
  Heart,
  LifeBuoy,
  MessageCircleQuestion,
  Newspaper,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Tag,
  Users,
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
  { href: "/about", label: "About", icon: Users },
  { href: "/manifesto", label: "Manifesto", icon: ScrollText },
  { href: "/pricing", label: "Pricing", icon: Tag },
  { href: "/safety", label: "Safety", icon: ShieldCheck },
  {
    label: "Resources",
    icon: BookOpen,
    children: [
      {
        href: "/faq",
        label: "FAQ",
        icon: MessageCircleQuestion,
      },
      {
        href: WHITEPAPER_URL,
        label: "Whitepaper",
        icon: FileText,
        external: true,
      },
      {
        href: "/press",
        label: "Press",
        icon: Newspaper,
      },
      {
        href: "/support",
        label: "Help & support",
        icon: LifeBuoy,
      },
      {
        href: "/support-us",
        label: "Support Xolace",
        icon: Heart,
      },
      {
        href: "https://ambassador.xolaceinc.com",
        label: "Ambassadors",
        icon: Sparkles,
        external: true,
      },
    ],
  },
]

export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function isGroupActive(pathname: string, group: NavGroup) {
  return group.children.some((child) => isActivePath(pathname, child.href))
}

// The last row of the phone menu (the bar itself has no download button). On iPhone/iPad and Android the row
// links straight to the visitor's store instead (lib/store.ts); this href is the fallback for every other device.
export const GET_APP_LINK: NavLink = {
  href: "/#download",
  label: "Get the app",
  icon: Download,
}
