import Link from "next/link"
import { ArrowRight, Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import { Section, ledgerButton } from "@/components/shared/ledger"
import { MascotPanel } from "@/components/shared/mascot-panel"

export function FaqContact() {
  return (
    <Section width="landing" labelledBy="faq-close-title">
      <MascotPanel
        titleId="faq-close-title"
        title="Still have a question?"
        description="Write to us and a person on the team will answer."
      >
        <a
          href="mailto:support@xolaceinc.com"
          className={cn(
            ledgerButton.primary,
            "border border-transparent font-medium"
          )}
        >
          <Mail aria-hidden className="size-4" />
          Email support
        </a>
        <Link
          href="/about#contact"
          className={cn(ledgerButton.secondary, "font-medium")}
        >
          Other ways to reach us
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </MascotPanel>
    </Section>
  )
}
