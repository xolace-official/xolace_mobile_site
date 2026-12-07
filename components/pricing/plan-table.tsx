import type { ReactNode } from "react"
import { planRows } from "@/lib/plans"
import type { Billing, PlusPrice } from "@/lib/pricing"
import { cn } from "@/lib/utils"
import { CardHeading, ledgerButton } from "@/components/shared/ledger"
import { GetAppLink } from "@/components/shared/get-app-link"
import { PriceLine } from "./price-line"

// One grid for the price row and every feature row, so the Free and Plus columns line up from lg; below it the
// feature name runs full width and the two plans sit side by side under it.
const GRID =
  "grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-x-8"
const label = "text-xs tracking-[0.14em] uppercase lg:sr-only"

export function PlanTable({
  billing,
  price,
  header,
  className,
}: {
  billing: Billing
  price: PlusPrice
  // The section header: above the plans on phones, in the empty first column beside them from lg
  header: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <div className={cn(GRID, "items-stretch pb-6")}>
        <div className="col-span-2 mb-8 lg:col-span-1 lg:mb-0">{header}</div>
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-xo-surface-lowest p-4 md:p-6">
          <CardHeading>Free</CardHeading>
          <div className="flex flex-col gap-1">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-3xl font-medium tracking-[-0.025em] text-foreground tabular-nums">
                $0
              </span>
              <span className="text-muted-foreground">forever</span>
            </p>
            <p className="text-sm text-muted-foreground">
              Reflect, vent, and talk to a real person, free.
            </p>
          </div>
          <GetAppLink
            className={cn(
              ledgerButton.secondary,
              "mt-auto px-4 font-medium whitespace-nowrap md:px-8"
            )}
          />
        </div>
        <div className="flex flex-col gap-4 rounded-2xl border border-primary/30 bg-primary/[0.04] p-4 md:p-6">
          <CardHeading className="text-primary">Xolace Plus</CardHeading>
          <PriceLine billing={billing} price={price} size="sm" />
          <p className="text-sm text-muted-foreground">
            Support for your day, and a clearer view of what&rsquo;s building.
          </p>
          <GetAppLink
            className={cn(
              ledgerButton.primary,
              "mt-auto border border-transparent px-4 font-medium whitespace-nowrap md:px-8"
            )}
          >
            Try Plus
          </GetAppLink>
        </div>
      </div>

      {/* Rows are grids so the name can span both plans on phones; explicit roles keep the table semantics. */}
      <table role="table" className="block w-full text-left">
        <caption className="sr-only">What Free and Xolace Plus include</caption>
        <tbody role="rowgroup" className="block border-t border-border">
          {planRows.map((row) => (
            <tr
              key={row.id}
              role="row"
              className={cn(GRID, "border-b border-border py-5 lg:py-6")}
            >
              <th
                scope="row"
                role="rowheader"
                className="col-span-2 flex flex-col gap-1 font-normal lg:col-span-1"
              >
                <span className="text-ui font-medium text-foreground">
                  {row.name}
                </span>
                <span className="text-ui-sm text-muted-foreground">
                  {row.about}
                </span>
              </th>
              <td
                role="cell"
                className="flex flex-col gap-1 text-ui text-muted-foreground"
              >
                {/* The price row scrolls away on phones, so each cell names its plan there */}
                <span className={label}>Free</span>
                {row.free ?? <span>Not included</span>}
              </td>
              <td
                role="cell"
                className="flex flex-col gap-1 text-ui text-foreground"
              >
                <span className={cn(label, "text-primary")}>Plus</span>
                {row.plus}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
