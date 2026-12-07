import { describe, expect, test } from "bun:test"
import {
  ANDROID_PACKAGE,
  ANDROID_SHA256_CERT_FINGERPRINT,
  appSchemeUrl,
  appleAppSiteAssociation,
  giftSchemeUrl,
  assetLinks,
  isCertFingerprint,
} from "./app-links"
import { PLAY_STORE_URL, playStoreUrlForGift } from "./links"

const FINGERPRINT = Array.from({ length: 32 }, () => "AB").join(":")

describe("apple-app-site-association", () => {
  test("opens only /lantern/* and /gift/* in the production app", () => {
    expect(appleAppSiteAssociation()).toEqual({
      applinks: {
        details: [
          {
            appIDs: ["KH72W5N8KJ.com.xolaceincorg.xolace"],
            components: [{ "/": "/lantern/*" }, { "/": "/gift/*" }],
          },
        ],
      },
    })
  })
})

describe("assetlinks.json", () => {
  test("lists no app while the fingerprint is a placeholder", () => {
    expect(assetLinks("REPLACE_WITH_PLAY_APP_SIGNING_SHA256")).toEqual([])
    expect(assetLinks("ab:cd")).toEqual([])
  })

  test("declares the package once a real fingerprint is set", () => {
    expect(assetLinks(FINGERPRINT)).toEqual([
      {
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: "com.xolaceincorg.xolace",
          sha256_cert_fingerprints: [FINGERPRINT],
        },
      },
    ])
  })

  test("ships the Play app signing fingerprint", () => {
    expect(isCertFingerprint(ANDROID_SHA256_CERT_FINGERPRINT)).toBe(true)
    expect(assetLinks()).toHaveLength(1)
  })

  test("uses the package the Play Store link points at", () => {
    expect(PLAY_STORE_URL).toEndWith(`id=${ANDROID_PACKAGE}`)
  })

  test("accepts only colon-separated uppercase SHA-256", () => {
    expect(isCertFingerprint(FINGERPRINT)).toBe(true)
    expect(isCertFingerprint(FINGERPRINT.toLowerCase())).toBe(false)
    expect(isCertFingerprint(FINGERPRINT.replaceAll(":", ""))).toBe(false)
  })
})

describe("appSchemeUrl", () => {
  test("opens the entry through the app's own scheme", () => {
    expect(appSchemeUrl("loud-at-night")).toBe("xolace://library/loud-at-night")
  })
})

describe("gift links", () => {
  test("open the gift through the app's own scheme", () => {
    expect(giftSchemeUrl("K7QX-29PM")).toBe("xolace://gift/K7QX-29PM")
  })

  test("the Play button carries gift_<code> as the install referrer", () => {
    const url = new URL(playStoreUrlForGift("K7QX-29PM"))
    expect(url.searchParams.get("id")).toBe(ANDROID_PACKAGE)
    expect(url.searchParams.get("referrer")).toBe("gift_K7QX-29PM")
  })
})
