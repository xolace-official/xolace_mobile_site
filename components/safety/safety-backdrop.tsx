import type { LucideIcon } from "lucide-react"

// A section's quiet emblem, centred behind its content: the subject's icon inside protective rings, one ring turning
// slowly. Faint enough that text over it keeps its contrast; used on a few sections only, so it stays special.
export function SafetyBackdrop({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 md:size-[46rem]">
        <div className="absolute inset-0 rounded-full border border-foreground/[0.07]" />
        <div className="absolute inset-[11%] animate-spin rounded-full border border-dashed border-primary/[0.18] [animation-duration:90s] motion-reduce:animate-none" />
        <div className="absolute inset-[22%] rounded-full border border-foreground/[0.07]" />
        <Icon
          className="absolute inset-[32%] size-[36%] text-foreground/[0.06]"
          strokeWidth={0.6}
        />
      </div>
    </div>
  )
}
