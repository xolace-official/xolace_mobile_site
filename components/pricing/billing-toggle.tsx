"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { Billing, PlusPrice } from "@/lib/pricing"
import { cn } from "@/lib/utils"
import { SavingTag } from "./saving-tag"

const OPTIONS: { value: Billing; label: string }[] = [
  { value: "annual", label: "Yearly" },
  { value: "monthly", label: "Monthly" },
]

// The theme switch's look: a solid track with the chosen option raised on a pill; the saving rides on Yearly
export function BillingToggle({
  billing,
  onChange,
  price,
  className,
}: {
  billing: Billing
  onChange: (billing: Billing) => void
  price: PlusPrice
  className?: string
}) {
  return (
    <ToggleGroup
      type="single"
      value={billing}
      // Radix clears the value when the pressed item is pressed again; keep one plan selected.
      onValueChange={(value) => value && onChange(value as Billing)}
      aria-label="Billing"
      spacing={1}
      className={cn(
        "rounded-full border border-border bg-background p-1",
        className
      )}
    >
      {OPTIONS.map(({ value, label }) => (
        <ToggleGroupItem
          key={value}
          value={value}
          className="h-auto min-h-11 gap-2 rounded-full px-5 text-ui font-medium text-muted-foreground hover:bg-transparent hover:text-foreground data-[state=on]:bg-secondary data-[state=on]:text-foreground data-[state=on]:ring-1 data-[state=on]:ring-border md:min-h-10"
        >
          {label}
          {value === "annual" && (
            <SavingTag price={price} className="text-xs text-primary" />
          )}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
