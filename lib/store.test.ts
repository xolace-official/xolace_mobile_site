import { describe, expect, test } from "bun:test"
import { APP_STORE_URL, PLAY_STORE_URL } from "./links"
import { detectMobilePlatform, storeUrlFor } from "./store"

const UA = {
  iphone:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
  ipadOld:
    "Mozilla/5.0 (iPad; CPU OS 12_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.1 Mobile/15E148 Safari/604.1",
  ipadAsMac:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15",
  android:
    "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
  windows:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
}

describe("detectMobilePlatform", () => {
  test("iPhones and iPads are iOS", () => {
    expect(detectMobilePlatform(UA.iphone)).toBe("ios")
    expect(detectMobilePlatform(UA.ipadOld)).toBe("ios")
  })

  test("an iPad that reports itself as a Mac is iOS, a real Mac is not", () => {
    expect(detectMobilePlatform(UA.ipadAsMac, 5)).toBe("ios")
    expect(detectMobilePlatform(UA.ipadAsMac, 0)).toBeNull()
  })

  test("Android phones are Android", () => {
    expect(detectMobilePlatform(UA.android)).toBe("android")
  })

  test("desktops and unknown devices are not guessed", () => {
    expect(detectMobilePlatform(UA.windows)).toBeNull()
    expect(detectMobilePlatform("")).toBeNull()
  })
})

describe("storeUrlFor", () => {
  test("sends each platform to its own store", () => {
    expect(storeUrlFor("ios")).toBe(APP_STORE_URL)
    expect(storeUrlFor("android")).toBe(PLAY_STORE_URL)
  })

  test("returns null when the platform is unknown", () => {
    expect(storeUrlFor(null)).toBeNull()
  })
})
