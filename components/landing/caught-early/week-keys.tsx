import { cn } from "@/lib/utils"
import { BEATS, WEEK_DAYS } from "./beats"

// The week under the stage: a key for each day Xolace does something, plain labels for the quiet days in between.
// A line runs through the week and fills in pink up to the day on show.
export function WeekKeys({
  active,
  onSelect,
}: {
  active: number
  onSelect: (beat: number) => void
}) {
  const activeDay = BEATS[active].day
  return (
    <div
      role="group"
      aria-label="One example week"
      className="grid grid-cols-7"
    >
      {WEEK_DAYS.map((day, d) => {
        const beat = BEATS.findIndex((b) => b.day === d)
        const short = day.slice(0, 3)
        const label = (
          <>
            <span className="md:hidden">{day[0]}</span>
            <span className="hidden md:inline">{short}</span>
          </>
        )
        return (
          <div key={day} className="relative flex justify-center">
            {d > 0 && (
              <span
                aria-hidden
                className={cn(
                  "absolute top-1/2 left-0 h-0.5 w-1/2 -translate-y-1/2 transition-colors duration-500",
                  d <= activeDay ? "bg-primary" : "bg-border"
                )}
              />
            )}
            {d < WEEK_DAYS.length - 1 && (
              <span
                aria-hidden
                className={cn(
                  "absolute top-1/2 right-0 h-0.5 w-1/2 -translate-y-1/2 transition-colors duration-500",
                  d < activeDay ? "bg-primary" : "bg-border"
                )}
              />
            )}
            {beat === -1 ? (
              <span
                aria-hidden
                className="relative flex h-11 items-center bg-xo-surface-lowest px-2 font-mono text-xs tracking-[0.1em] text-muted-foreground uppercase"
              >
                {label}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onSelect(beat)}
                aria-pressed={beat === active}
                aria-label={`${day}: ${BEATS[beat].title}`}
                className={cn(
                  "relative mx-0.5 flex h-11 w-full max-w-22 items-center justify-center rounded-lg border font-mono text-xs tracking-[0.1em] uppercase transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
                  beat === active
                    ? "border-primary-strong bg-primary-strong text-primary-foreground"
                    : "border-border bg-card text-foreground shadow-[inset_0_-2px_0_var(--border)] hover:bg-muted"
                )}
              >
                {label}
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
