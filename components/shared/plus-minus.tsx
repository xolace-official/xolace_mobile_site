import { cn } from "@/lib/utils"

// The open/close mark for disclosure rows (FAQ answers): a plus whose upright bar turns flat as the row opens, so it
// becomes a minus. Driven by the nearest `group/accordion-trigger` ancestor's aria-expanded, so it needs no state.
export function PlusMinus({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid size-6 shrink-0 place-items-center text-muted-foreground transition-colors duration-300 group-hover/accordion-trigger:text-foreground group-aria-expanded/accordion-trigger:text-foreground motion-reduce:transition-none",
        className
      )}
    >
      <span className="absolute h-0.5 w-5 rounded-full bg-current" />
      <span className="absolute h-5 w-0.5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-aria-expanded/accordion-trigger:rotate-90 motion-reduce:transition-none" />
    </span>
  )
}
