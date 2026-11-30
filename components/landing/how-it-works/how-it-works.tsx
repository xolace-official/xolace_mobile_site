import { Section } from "@/components/shared/ledger"
import { HowItWorksPinned } from "./how-it-works-pinned"
import { HowItWorksStories } from "./how-it-works-stories"

// "Inside the app": what you actually do, four real screens. Flow (#flow) shows the idea; this shows the app, so it
// never repeats the hero or calls itself "How it works". Keeps the old id="paths", so shared /#paths links still land.
// One Section header for both layouts (it used to render twice, once per layout).
export function HowItWorks() {
  return (
    <Section
      id="paths"
      width="default"
      className="bg-muted"
      title="A few minutes, most days."
      description="What happens when you open it: four steps from a messy first sentence to support for your day."
    >
      <HowItWorksPinned />
      <HowItWorksStories />
    </Section>
  )
}
