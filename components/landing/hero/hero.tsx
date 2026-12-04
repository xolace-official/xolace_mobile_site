"use client"

// The hero: the message over a painted night scene (the campfire), filling the first screen. The scene is drawn for
// the dark palette, so the hero is `.dark` in both themes, and its bottom edge fades into whatever page follows.
// The animation is its own section (flow.tsx), reached through "See how it helps".
import { useRef } from "react"
import { m as motion, useScroll, useTransform } from "motion/react"
import { usePrefersReducedMotion } from "@/hooks/use-media-query"
import { SCENES, SceneImage } from "@/components/shared/scene-image"
import { FLOW_ID } from "./flow"
import { HeroCopy } from "./hero-copy"

export function Hero() {
  const still = usePrefersReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  // A function, not a [0, 0.8] → [1, 0.3] range: motion hands range-mapped opacity to the browser's native scroll
  // timeline, which measures the whole page instead of the hero, so the fade barely moved
  const heroOpacity = useTransform(
    scrollYProgress,
    (p) => 1 - Math.min(p / 0.8, 1) * 0.7
  )
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -40])

  return (
    // The hero fades out onto #felt's surface colour (the section under it), so there's no seam where they meet
    <div className="bg-xo-surface-lowest">
      <section
        ref={heroRef}
        className="dark section-spacing relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background mask-b-from-[calc(100%-5rem)] text-foreground lg:mask-b-from-[calc(100%-8rem)]"
      >
        {/* On wide screens it runs 4% past the bottom, cropping bare ground */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 bottom-0 md:-bottom-[4%]"
        >
          <SceneImage scene={SCENES.campfire} className="object-bottom" />
          {/* A soft shade behind the centred words, so they read over the treeline and the characters */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_50%_50%,var(--background),transparent)] opacity-80" />
        </div>
        {/* Centred on every screen; mt-16 offsets the fixed navbar so it sits centred in the visible area. As you scroll past,
            the message eases back (fades, rises) so the eye moves on; off under reduced motion */}
        <motion.div
          style={still ? undefined : { opacity: heroOpacity, y: heroY }}
          className="section-container-wide relative z-10 mt-16 w-full"
        >
          <HeroCopy flowId={FLOW_ID} />
        </motion.div>
      </section>
    </div>
  )
}
