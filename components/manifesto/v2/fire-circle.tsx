import { Flame } from "lucide-react"
import { KINDLINGS } from "@/lib/kindlings"

const PEOPLE_LIGHTS = 9

// Percent offsets from the centre of a square, for an item `i` of `count` on a ring of `radius` percent
function onRing(i: number, count: number, radius: number, start = -90) {
  const angle = ((start + (i * 360) / count) * Math.PI) / 180
  return {
    left: `${50 + Math.cos(angle) * radius}%`,
    top: `${50 + Math.sin(angle) * radius}%`,
  }
}

// The campfire picture: the Fire (the AI) in the middle, the five Kindlings around it, and people as lights in the dark
export function FireCircle() {
  return (
    <figure className="mx-auto w-full max-w-[20rem] md:max-w-[30rem]">
      <div
        role="img"
        aria-label="The Fire in the middle, the five Kindlings around it, and other people as lights in the dark around them"
        className="relative aspect-square w-full"
      >
        <div className="absolute inset-0 rounded-full border border-dashed border-border" />
        <div className="absolute inset-[19%] rounded-full border border-border/70" />

        <div className="animate-ember absolute top-1/2 left-1/2 grid size-22 -translate-1/2 place-items-center rounded-full bg-primary/15 text-primary shadow-[0_0_80px_var(--primary)] md:size-28">
          <Flame className="size-9 md:size-12" strokeWidth={1.5} />
        </div>

        {KINDLINGS.map(({ id, name, icon: Icon, color }, i) => (
          <div
            key={id}
            className="absolute flex -translate-1/2 flex-col items-center gap-1.5"
            style={onRing(i, KINDLINGS.length, 31)}
          >
            <span
              className="grid size-10 place-items-center rounded-full border border-border bg-background md:size-11"
              style={{ color }}
            >
              <Icon className="size-4.5 md:size-5" strokeWidth={1.5} />
            </span>
            <span className="hidden text-xs whitespace-nowrap text-foreground md:block">
              {name}
            </span>
          </div>
        ))}

        {Array.from({ length: PEOPLE_LIGHTS }, (_, i) => (
          <span
            key={i}
            className="animate-twinkle absolute size-2.5 -translate-1/2 rounded-full bg-accent"
            style={{
              ...onRing(i, PEOPLE_LIGHTS, 50, -70),
              animationDelay: `${i * 0.45}s`,
            }}
          />
        ))}
      </div>
      {/* The key: without it the outer lights read as decoration, not as people */}
      <figcaption className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Flame
            aria-hidden
            className="size-3.5 text-primary"
            strokeWidth={1.5}
          />
          The Fire, the AI
        </span>
        <span className="flex items-center gap-1.5">
          <span
            aria-hidden
            className="size-3 rounded-full border border-border bg-background"
          />
          Kindlings, things to do
        </span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="size-2.5 rounded-full bg-accent" />
          People who feel it too
        </span>
      </figcaption>
    </figure>
  )
}
