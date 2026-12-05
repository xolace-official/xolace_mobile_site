import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { WHITEPAPER_URL } from "@/lib/links"
import { Section, ledgerButton } from "@/components/shared/ledger"
import { ContactCards } from "@/components/shared/contact-cards"

// Two inboxes as cards, then the press kit and whitepaper. The press kit itself lives on /press.
export function ContactSection() {
  return (
    <Section
      id="contact"
      width="landing"
      title="Get in touch."
      description="We reply the same day. No forms: just email us."
    >
      <ContactCards />
      <div className="mt-6 grid gap-3 sm:flex">
        <Link
          href="/press"
          className={cn(ledgerButton.secondary, "font-medium")}
        >
          Press kit
        </Link>
        <a
          href={WHITEPAPER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(ledgerButton.secondary, "font-medium")}
        >
          Read the whitepaper
          <ArrowUpRight aria-hidden className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </Section>
  )
}
