import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/links"

export type MobilePlatform = "ios" | "android"

// Reads the platform from the user agent. Anything that isn't clearly iOS or Android (desktops, unknown devices)
// returns null, so callers fall back to a page that offers both stores instead of guessing.
export function detectMobilePlatform(
  userAgent: string,
  maxTouchPoints = 0
): MobilePlatform | null {
  if (/android/i.test(userAgent)) return "android"
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios"
  // iPadOS 13+ reports itself as a Mac; a "Mac" with a touchscreen is an iPad
  if (/macintosh/i.test(userAgent) && maxTouchPoints > 1) return "ios"
  return null
}

export function storeUrlFor(platform: MobilePlatform | null): string | null {
  if (platform === "ios") return APP_STORE_URL
  if (platform === "android") return PLAY_STORE_URL
  return null
}
