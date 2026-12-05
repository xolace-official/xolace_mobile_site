import { ContactCards } from "@/components/shared/contact-cards"
import { Section } from "@/components/shared/ledger"

// The same two inbox cards as /about
export function PressContact() {
  return (
    <Section
      id="contact"
      width="landing"
      className="scroll-mt-16"
      title="Get in touch."
      description="Writing to a deadline? Put it in the subject line."
    >
      <ContactCards />
    </Section>
  )
}
