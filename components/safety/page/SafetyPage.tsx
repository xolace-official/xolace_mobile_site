import { SafetyAge } from "@/components/safety/safety-age"
import { SafetyCheck } from "@/components/safety/safety-check"
import { SafetyCrisis } from "@/components/safety/safety-crisis"
import { SafetyGaps } from "@/components/safety/safety-gaps"
import { SafetyHero } from "@/components/safety/safety-hero"
import { SafetyNot } from "@/components/safety/safety-not"
import { SafetyXolacers } from "@/components/safety/safety-xolacers"

export function SafetyPage() {
  return (
    <main className="pt-16 md:pt-20">
      <SafetyHero />
      <SafetyCheck />
      <SafetyCrisis />
      <SafetyXolacers />
      <SafetyAge />
      <SafetyNot />
      <SafetyGaps />
    </main>
  )
}
