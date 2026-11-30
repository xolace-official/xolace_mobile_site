"use client"

import { useState } from "react"
import { ArrowUp } from "lucide-react"
import {
  AnimatePresence,
  m as motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react"
import { usePrefersReducedMotion } from "@/hooks/use-media-query"

// Shows once the page has scrolled past this point
const SHOW_AFTER_PX = 400
// The ring is drawn over the 44px button's 1px border: radius 21.25 at 1.5px wide covers its outer edge exactly
const RING_RADIUS = 21.25

// Back to top, bottom right on every page (rendered in the layout). One round button in ThemeSwitch's pill style;
// a teal (accent) ring along its edge fills as the page scrolls down and empties on the way up.
// On phones it sits above the home page's download bar.
export function BackToTop() {
  const reduce = usePrefersReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const [visible, setVisible] = useState(false)
  // Motion values, so scrolling only re-renders when the button crosses the threshold
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > SHOW_AFTER_PX))

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
    // Keyboard users start again from the top of the page, not from a button that has just disappeared
    const main = document.querySelector("main")
    if (!main) return
    main.setAttribute("tabindex", "-1")
    main.style.outline = "none"
    main.focus({ preventScroll: true })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={
            reduce
              ? { opacity: 0, transition: { duration: 0 } }
              : { opacity: 0, y: 8 }
          }
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed right-4 bottom-20 z-40 grid size-11 place-items-center rounded-full border border-border bg-background text-foreground shadow-sm shadow-foreground/10 transition-colors outline-none [-webkit-tap-highlight-color:transparent] hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/50 md:right-8 md:bottom-8"
        >
          <svg
            aria-hidden
            viewBox="0 0 44 44"
            className="pointer-events-none absolute -inset-px size-[calc(100%+2px)] -rotate-90"
          >
            <motion.circle
              cx="22"
              cy="22"
              r={RING_RADIUS}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp aria-hidden className="size-4" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
