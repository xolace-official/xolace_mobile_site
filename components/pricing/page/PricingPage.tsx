import { PricingPlans } from "@/components/pricing/pricing-plans"
import { PricingClose } from "@/components/pricing/pricing-close"

export function PricingPage() {
  return (
    <main className="pt-16 md:pt-20">
      <PricingPlans />
      <PricingClose />
    </main>
  )
}
