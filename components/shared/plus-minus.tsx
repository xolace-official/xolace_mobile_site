import { cn } from "@/lib/utils"

// The open/close mark for disclosure rows (FAQ answers): a plus whose upright bar turns flat as the row opens, so it
// becomes a minus. Driven by the nearest `group/accordion-trigger` ancestor's aria-expanded, so it needs no state.
export function PlusMinus({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid size-8 shrink-0 place-items-center rounded-full border border-border transition-colors duration-300 group-hover/accordion-trigger:border-foreground/30 group-aria-expanded/accordion-trigger:bg-foreground/[0.06] motion-reduce:transition-none",
        className
      )}
    >
      <span className="absolute h-px w-3 rounded-full bg-foreground" />
      <span className="absolute h-3 w-px rounded-full bg-foreground transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-aria-expanded/accordion-trigger:rotate-90 motion-reduce:transition-none" />
    </span>
  )
}
