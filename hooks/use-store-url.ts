"use client"

import { useSyncExternalStore } from "react"
import { detectMobilePlatform, storeUrlFor } from "@/lib/store"

const noop = () => () => {}

// The visitor's own store (App Store on iPhone/iPad, Google Play on Android), or null for anything else.
// The server and the first client render get null, so the HTML matches; the real value arrives right after hydration.
export function useStoreUrl() {
  return useSyncExternalStore(
    noop,
    () =>
      storeUrlFor(
        detectMobilePlatform(navigator.userAgent, navigator.maxTouchPoints)
      ),
    () => null
  )
}
