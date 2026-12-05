import { cn } from "@/lib/utils"

// The open/close mark for disclosure rows (FAQ answers): a plus whose upright bar turns flat as the row opens, so it
// becomes a minus. It needs no state: on a shadcn Accordion it follows the nearest `group/accordion-trigger`'s
// aria-expanded; on a native <details> (`on="details"`) the details needs `group/faq` and its summary `group/faq-q`.
const states = {
  accordion: {
    mark: "group-hover/accordion-trigger:text-foreground group-aria-expanded/accordion-trigger:text-foreground",
    bar: "group-aria-expanded/accordion-trigger:rotate-90",
  },
  details: {
    mark: "group-hover/faq-q:text-foreground group-open/faq:text-foreground",
    bar: "group-open/faq:rotate-90",
  },
}

export function PlusMinus({
  className,
  on = "accordion",
}: {
  className?: string
  on?: keyof typeof states
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid size-6 shrink-0 place-items-center text-muted-foreground transition-colors duration-300 motion-reduce:transition-none",
        states[on].mark,
        className
      )}
    >
      <span className="absolute h-0.5 w-5 rounded-full bg-current" />
      <span
        className={cn(
          "absolute h-5 w-0.5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          states[on].bar
        )}
      />
    </span>
  )
}
