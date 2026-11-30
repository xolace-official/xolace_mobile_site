import { cn } from "@/lib/utils"

// Marks a nav item whose page isn't built yet. The visible word is also what screen readers hear.
export function SoonTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "rounded-full border border-border px-2 text-xs leading-5 font-normal text-muted-foreground",
        className
      )}
    >
      Soon
    </span>
  )
}
