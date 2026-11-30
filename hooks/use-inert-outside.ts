"use client"

import { useEffect } from "react"

// While an overlay is open, everything else on the page is made `inert`: focus can't Tab out of it and screen readers
// only see it. Works on the body's direct children, so pass the ids of the overlay's top-level elements.
export function useInertOutside(active: boolean, keepIds: string[]) {
  const key = keepIds.join(" ")

  useEffect(() => {
    if (!active) return
    const keep = key
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const made: HTMLElement[] = []
    for (const child of Array.from(document.body.children)) {
      if (!(child instanceof HTMLElement) || child.inert) continue
      if (keep.some((el) => child.contains(el))) continue
      child.inert = true
      made.push(child)
    }
    return () => made.forEach((el) => (el.inert = false))
  }, [active, key])
}
