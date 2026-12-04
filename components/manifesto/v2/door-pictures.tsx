import { Heart, Hourglass } from "lucide-react"

// Small pictures for the two doors. Decorative (aria-hidden): the card's words carry the meaning.

// "Perform it.": a post, with hearts drifting up from it
export function FeedPicture() {
  return (
    <div
      aria-hidden
      className="relative h-28 overflow-hidden rounded-xl border border-border/60 bg-background p-4"
    >
      <div className="flex items-center gap-3">
        <span className="size-8 rounded-full bg-secondary" />
        <div className="flex flex-col gap-1.5">
          <span className="h-2 w-24 rounded-full bg-secondary" />
          <span className="h-2 w-16 rounded-full bg-secondary/70" />
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-1.5">
        <span className="h-2 w-[85%] rounded-full bg-secondary/70" />
        <span className="h-2 w-[60%] rounded-full bg-secondary/70" />
      </div>
      {["right-6 bottom-3", "right-14 bottom-8", "right-9 bottom-14"].map(
        (position, i) => (
          <Heart
            key={position}
            className={`animate-drift absolute size-4 fill-primary/60 text-primary ${position}`}
            style={{ animationDelay: `${i * 1.1}s`, animationDuration: "4s" }}
            strokeWidth={1.5}
          />
        )
      )}
    </div>
  )
}

// "Wait until it's bad.": a waitlist, with you at the back of it
export function WaitlistPicture() {
  return (
    <div
      aria-hidden
      className="flex h-28 flex-col justify-center gap-4 rounded-xl border border-border/60 bg-background p-4"
    >
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Waitlist</span>
        <Hourglass className="size-4" strokeWidth={1.5} />
      </div>
      <div className="flex items-center gap-2">
        {Array.from({ length: 7 }, (_, i) => (
          <span
            key={i}
            className="animate-twinkle size-5 rounded-full bg-secondary"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}
        <span className="ms-1 flex items-center gap-1.5 text-xs text-primary">
          <span className="size-5 rounded-full bg-primary/70" />
          You
        </span>
      </div>
    </div>
  )
}
