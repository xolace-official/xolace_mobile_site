import Link from "next/link"
import { XolaceLogo } from "@/components/shared/xolace-logo"
import { LinkedIn } from "@/components/socials/linkedin-icon"
import { Instagram } from "@/components/socials/instagram-icon"
import { WhatsApp } from "@/components/socials/whatsapp-icon"
import { TikTokLight } from "@/components/socials/tiktok-icon-light"
import { Reddit } from "@/components/socials/reddit-icon"
import { CrisisLineInline } from "@/components/shared/crisis-lines"
import { DANGER_LINE } from "@/lib/crisis-resources"
import { ProductHuntBadge } from "@/components/shared/product-hunt-badge"

type NavLink = { label: string; href: string; external?: boolean }

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/xolace-inc/",
    icon: <LinkedIn className="size-5" />,
    color: undefined,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/xolaceinc/",
    icon: <Instagram className="size-5" />,
    color: undefined,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@talk.with.xolace",
    icon: <TikTokLight className="size-5" fill="currentColor" />,
    color: "currentColor",
  },
  {
    label: "Reddit",
    href: "https://www.reddit.com/r/Xolace/",
    icon: <Reddit className="size-5" />,
    color: undefined,
  },
  {
    label: "WhatsApp",
    href: "https://whatsapp.com/channel/0029Vb68RgXGpLHPmY1pL73s",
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

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/20 bg-xo-surface-lowest">
      {/* Main columns */}
      <div className="relative mx-auto flex max-w-screen-2xl flex-col gap-16 px-4 pt-16 pb-4 md:px-12 md:pt-20 md:pb-8 lg:px-16">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between md:gap-16">
          {/* Brand column */}
          <div className="shrink-0 space-y-6 md:max-w-xs">
            <Link href="/" className="group flex w-fit">
              <XolaceLogo
                size="sm"
                className="opacity-70 transition-opacity duration-300 group-hover:opacity-100"
              />
            </Link>

            <p className="text-sm leading-relaxed font-light text-muted-foreground">
              A quiet place to be human. Not a feed. Not a clinic. The space
              before, between, and outside therapy.
            </p>

            {/* Social icons with brand colours */}
            <div className="flex flex-wrap items-center gap-1">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{ color: s.color }}
                  className="flex size-11 items-center justify-center rounded-lg border bg-secondary transition-colors duration-300 hover:bg-xo-surface-bright"
                >
                  {s.icon}
                </Link>
              ))}
            </div>

            <ProductHuntBadge placement="footer" />
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-10 md:grid-cols-3 md:gap-12">
            {sections.map(({ key, label }) => (
              <div key={key} className="space-y-4">
                <p className="section-label">{label}</p>
                <div className="space-y-2.5">
                  {links[key].map((l) => (
                    <div key={l.label}>
                      <Link
                        href={l.href}
                        target={l.external ? "_blank" : undefined}
                        rel={l.external ? "noopener noreferrer" : undefined}
                        className="text-ui font-light text-muted-foreground/80 transition-colors duration-300 hover:text-foreground"
                      >
                        {l.label}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-border/15 pb-10 sm:flex-row sm:items-center md:pb-0">
          {/* Full muted colour, not faded: this is crisis information and must stay readable in light mode */}
          <p className="max-w-xl font-serif text-[12px] leading-relaxed text-muted-foreground italic">
            Xolace is not a crisis service. {DANGER_LINE} To talk to someone
            now:{" "}
            <CrisisLineInline linkClassName="transition-colors duration-300 hover:text-foreground" />
            .
          </p>
          <p className="shrink-0 text-sm tracking-[0.04em] text-muted-foreground/55 sm:text-[11px]">
            &copy; 2026 XOLACEINC LTD
          </p>
        </div>
      </div>
    </footer>
  )
}
