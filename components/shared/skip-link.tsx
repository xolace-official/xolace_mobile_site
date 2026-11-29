"use client"

// The first thing a keyboard user reaches: hidden until focused, then jumps past the navbar to the page's <main>.
// Works on every page without each <main> needing an id; tabindex -1 lets main take focus without joining the tab order.
export function SkipLink() {
  return (
    <a
      href="#main"
      onClick={(e) => {
        const main = document.querySelector("main")
        if (!main) return
        e.preventDefault()
        main.setAttribute("tabindex", "-1")
        main.style.outline = "none"
        main.focus()
      }}
      className="sr-only rounded-full bg-background px-4 py-2 text-ui font-medium text-foreground ring-2 ring-ring focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-4 focus-visible:z-[70]"
    >
      Skip to content
    </a>
  )
}
