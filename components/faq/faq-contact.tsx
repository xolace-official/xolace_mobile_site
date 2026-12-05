import Link from "next/link"
import { LifeBuoy, Mail } from "lucide-react"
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
        <Link
          href="/support"
          className={cn(
            ledgerButton.primary,
            "border border-transparent font-medium"
          )}
        >
          <LifeBuoy aria-hidden className="size-4" />
          Get support
        </Link>
        <a
          href="mailto:support@xolaceinc.com"
          className={cn(ledgerButton.secondary, "font-medium")}
        >
          <Mail aria-hidden className="size-4" />
          support@xolaceinc.com
        </a>
      </MascotPanel>
    </Section>
  )
}
