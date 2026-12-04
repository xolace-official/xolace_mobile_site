import { AboutHero } from "@/components/about/about-hero"
import { FounderLetter } from "@/components/about/founder-letter"
import { TeamSection } from "@/components/about/team-section"
import { ContactSection } from "@/components/about/contact-section"

export function AboutPage() {
  return (
    <main className="pt-16 md:pt-20">
      <AboutHero />
      <FounderLetter />
      <TeamSection />
      <ContactSection />
    </main>
  )
}
