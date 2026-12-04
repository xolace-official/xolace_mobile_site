import { flushSync } from "react-dom"

type Point = { x: number; y: number }

// Changes the theme with the new one spreading out as a circle from `origin` (the button that was tapped), through
// a view transition. globals.css turns off the default cross-fade so only this reveal runs. Without view transitions,
// or under reduced motion, the theme just changes.
export function revealTheme(
  setTheme: (theme: string) => void,
  theme: string,
  origin: Point
) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (typeof document.startViewTransition !== "function" || reduce) {
    setTheme(theme)
    return
  }
  const width = window.visualViewport?.width ?? window.innerWidth
  const height = window.visualViewport?.height ?? window.innerHeight
  const radius = Math.hypot(
    Math.max(origin.x, width - origin.x),
    Math.max(origin.y, height - origin.y)
  )
  const transition = document.startViewTransition(() =>
    flushSync(() => setTheme(theme))
  )
  transition.ready.then(() =>
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${origin.x}px ${origin.y}px)`,
          `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
        ],
      },
      {
        duration: 500,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      }
    )
  )
}

// The centre of an element, for the reveal's origin
export function centreOf(element: Element): Point {
  const { left, top, width, height } = element.getBoundingClientRect()
  return { x: left + width / 2, y: top + height / 2 }
}
