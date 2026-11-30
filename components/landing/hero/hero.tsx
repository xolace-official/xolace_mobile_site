"use client"

// The hero: the message alone, filling the first screen, centred on every screen size. The animation is its own
// section (flow.tsx), reached through "How it works".
import { useRef } from "react"
import { m as motion, useScroll, useTransform } from "motion/react"
import { usePrefersReducedMotion } from "@/hooks/use-media-query"
import { HeroGlow } from "@/components/shared/ledger"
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
    <section
      ref={heroRef}
      className="section-spacing relative flex min-h-svh flex-col items-center justify-center overflow-hidden"
    >
      {/* The same single, still glow as the other pages' heroes: no moving light beams */}
      <HeroGlow />
      {/* mt-16 offsets the fixed 64px navbar, so the content sits centred in the visible screen */}
      {/* As you scroll past, the message eases back (fades, rises) so the eye moves on; off under reduced motion */}
      <motion.div
        style={still ? undefined : { opacity: heroOpacity, y: heroY }}
        className="section-container-wide relative z-10 mt-16 w-full"
      >
        <HeroCopy flowId={FLOW_ID} />
      </motion.div>
    </section>
  )
}
