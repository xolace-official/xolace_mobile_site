"use client"

import { useEffect } from "react"

// Freezes the page behind an overlay. `overflow: hidden` alone doesn't stop iOS touch scrolling or Lenis's wheel
// handling, so the body is fixed in place at its current offset; with nothing left to scroll, both stop.
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return

    const { body, documentElement: html } = document
    const y = window.scrollY
    const path = window.location.pathname
    const scrollbar = window.innerWidth - html.clientWidth
    const prev = {
      htmlOverflow: html.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
    }

    html.style.overflow = "hidden"
    body.style.position = "fixed"
    body.style.top = `-${y}px`
    body.style.width = "100%"
    // Keeps the page from shifting sideways when a desktop scrollbar disappears
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`

    return () => {
      html.style.overflow = prev.htmlOverflow
      body.style.position = prev.position
      body.style.top = prev.top
      body.style.width = prev.width
      body.style.paddingRight = prev.paddingRight
      // Back to where the reader was, unless a link took them to another page (that page starts at the top)
      if (window.location.pathname === path) {
        window.scrollTo({ top: y, behavior: "instant" })
      }
    }
  }, [locked])
}
