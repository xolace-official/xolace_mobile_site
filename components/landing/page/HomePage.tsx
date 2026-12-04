import dynamic from "next/dynamic"
import { Hero } from "@/components/landing/hero/hero"
import { Flow } from "@/components/landing/hero/flow"
import { ProblemSection } from "@/components/landing/problem-section"
import { SmoothScroll } from "@/components/shared/smooth-scroll"
import { MobileDownloadBar } from "@/components/shared/mobile-download-bar"
import { homeJsonLd } from "@/lib/structured-data"

const HowItWorks = dynamic(() =>
  import("@/components/landing/how-it-works/how-it-works").then((m) => ({
    default: m.HowItWorks,
  }))
)
const CaughtEarly = dynamic(() =>
  import("@/components/landing/caught-early/caught-early").then((m) => ({
    default: m.CaughtEarly,
  }))
)
const TrustSection = dynamic(() =>
  import("@/components/landing/trust-section").then((m) => ({
    default: m.TrustSection,
  }))
)
const TestimonialsSection = dynamic(() =>
  import("@/components/landing/testimonials-section").then((m) => ({
    default: m.TestimonialsSection,
  }))
)
const StartupProgramsSection = dynamic(() =>
  import("@/components/landing/startup-programs-section").then((m) => ({
    default: m.StartupProgramsSection,
  }))
)
const LandingFaq = dynamic(() =>
  import("@/components/landing/landing-faq").then((m) => ({
    default: m.LandingFaq,
  }))
)
const LaunchSection = dynamic(() =>
  import("@/components/landing/launch-section").then((m) => ({
    default: m.LaunchSection,
  }))
)
const SupportSection = dynamic(() =>
  import("@/components/landing/support-section").then((m) => ({
    default: m.SupportSection,
  }))
)

export function HomePage() {
  return (
    <SmoothScroll>
      {/* clip, not hidden: hidden makes <main> a scroll container and breaks the pinned phone in How it works */}
      <main className="relative overflow-clip">
        <script
          type="application/ld+json"
          // Escape "<" so no value can ever close the script tag
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(homeJsonLd()).replace(/</g, "\\u003c"),
          }}
        />
        {/* The arc: feel seen (Hero, ProblemSection) → what it does (Flow, HowItWorks, CaughtEarly) → trust → real people → download */}
        <Hero />
        <ProblemSection />
        <Flow />
        <HowItWorks />
        <CaughtEarly />
        <TrustSection />
        <TestimonialsSection />
        <StartupProgramsSection />
        <LandingFaq />
        <LaunchSection />
        <SupportSection />
      </main>
      <MobileDownloadBar />
    </SmoothScroll>
  )
}
