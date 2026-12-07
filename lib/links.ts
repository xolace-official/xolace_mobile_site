// No country segment, so Apple sends each visitor to their own storefront.
export const APP_STORE_URL = "https://apps.apple.com/app/xolace/id6761601429"
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.xolaceincorg.xolace"

// Play hands `referrer` to the app on its first launch, so an install from a gift page opens that gift
// (apps/mobile/src/features/gifts/link/gift-link-model.ts reads gift_<code>). The App Store has no such hand-off.
export function playStoreUrlForGift(code: string): string {
  return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(`gift_${code}`)}`
}

// Served from our own domain; next.config.mjs proxies it to where the PDF is published.
export const WHITEPAPER_URL = "/whitepaper.pdf"
