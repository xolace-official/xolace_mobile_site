import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { XolaceLogo } from "@/components/shared/xolace-logo"
import { LinkedIn } from "@/components/socials/linkedin-icon"
import { Instagram } from "@/components/socials/instagram-icon"
import { WhatsApp } from "@/components/socials/whatsapp-icon"
import { TikTokLight } from "@/components/socials/tiktok-icon-light"
import { Reddit } from "@/components/socials/reddit-icon"
import { CrisisLineInline } from "@/components/shared/crisis-lines"
import { DANGER_LINE } from "@/lib/crisis-resources"
import { ProductHuntBadge } from "@/components/shared/product-hunt-badge"
import { SOCIAL_URLS } from "@/lib/socials"
import { Body, Eyebrow } from "@/components/shared/ledger"

type NavLink = { label: string; href: string; external?: boolean }

const socials = [
  {
    label: "LinkedIn",
    href: SOCIAL_URLS.linkedin,
    icon: <LinkedIn className="size-5" />,
    color: undefined,
  },
  {
    label: "Instagram",
    href: SOCIAL_URLS.instagram,
    icon: <Instagram className="size-5" />,
    color: undefined,
  },
  {
    label: "TikTok",
    href: SOCIAL_URLS.tiktok,
    icon: <TikTokLight className="size-5" fill="currentColor" />,
    color: "currentColor",
  },
  {
    label: "Reddit",
    href: SOCIAL_URLS.reddit,
    icon: <Reddit className="size-5" />,
    color: undefined,
  },
  {
    label: "WhatsApp",
    href: SOCIAL_URLS.whatsapp,
    icon: <WhatsApp className="size-5" />,
    color: undefined,
  },
]

const links: Record<"explore" | "legal" | "contact", NavLink[]> = {
  explore: [
    { label: "About", href: "/about" },
    { label: "Manifesto", href: "/manifesto" },
    { label: "Pricing", href: "/pricing" },
    { label: "Safety", href: "/safety" },
    { label: "FAQ", href: "/faq" },
    { label: "Support Xolace", href: "/support-us" },
    {
      label: "Ambassadors",
      href: "https://ambassador.xolaceinc.com",
      external: true,
    },
    { label: "Press", href: "/press" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Support", href: "/support" },
  ],
  contact: [
    { label: "hello@xolaceinc.com", href: "mailto:hello@xolaceinc.com" },
    { label: "press@xolaceinc.com", href: "mailto:press@xolaceinc.com" },
    { label: "support@xolaceinc.com", href: "mailto:support@xolaceinc.com" },
  ],
}

const sections = [
  { key: "explore" as const, label: "Explore" },
  { key: "legal" as const, label: "Legal" },
  { key: "contact" as const, label: "Contact" },
]

// On every page. Shares the navbar's container, so the logo and columns line up with it and with page content;
// all type comes from the shared roles (Eyebrow labels, text-ui links, Body tagline, 12px fine print).
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-xo-surface-lowest">
      <div className="section-container-wide relative flex flex-col gap-16 pt-16 pb-24 md:pt-20 md:pb-10">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between md:gap-16">
          <div className="flex shrink-0 flex-col gap-6 md:max-w-xs">
            <Link
              href="/"
              aria-label="Xolace home"
              className="w-fit rounded-md focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <XolaceLogo size="sm" />
            </Link>

            <Body>
              A quiet place to be human. Not a feed. Not a clinic. The space
              before, between, and outside therapy.
            </Body>

            <div className="flex flex-wrap items-center gap-2">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Xolace on ${s.label}`}
                  style={{ color: s.color }}
                  className="flex size-11 items-center justify-center rounded-full border border-border/60 bg-background/60 transition-colors duration-300 hover:bg-xo-surface-bright focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  {s.icon}
                </Link>
              ))}
            </div>

            <ProductHuntBadge placement="footer" />
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-10 md:grid-cols-3 md:gap-12"
          >
            {sections.map(({ key, label }) => (
              <div key={key} className="flex flex-col gap-4">
                <Eyebrow>{label}</Eyebrow>
                {/* 44px rows on phones (the touch minimum); tighter on desktop where a pointer is precise */}
                <ul className="flex flex-col md:gap-2.5">
                  {links[key].map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        target={l.external ? "_blank" : undefined}
                        rel={l.external ? "noopener noreferrer" : undefined}
                        className="inline-flex min-h-11 items-center gap-1 rounded-sm text-ui break-words text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none md:min-h-0"
                      >
                        {l.label}
                        {l.external && (
                          <ArrowUpRight
                            aria-hidden
                            className="size-3.5 shrink-0"
                          />
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center">
          {/* Full muted colour, not faded: this is crisis information and must stay readable in light mode */}
          <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
            Xolace is not a crisis service. {DANGER_LINE} To talk to someone
            now:{" "}
            <CrisisLineInline linkClassName="transition-colors duration-300 hover:text-foreground" />
            .
          </p>
          <p className="shrink-0 text-xs text-muted-foreground">
            &copy; 2026 XOLACEINC LTD
          </p>
        </div>
      </div>
    </footer>
  )
}
