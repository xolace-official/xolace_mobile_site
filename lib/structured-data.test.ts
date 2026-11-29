import { describe, expect, test } from "bun:test"
import { APP_STORE_URL, PLAY_STORE_URL } from "./links"
import { SITE_DESCRIPTION, SITE_URL } from "./site"
import { SOCIAL_URLS } from "./socials"
import { homeJsonLd } from "./structured-data"

const graph = homeJsonLd()["@graph"]
const byType = (t: string) =>
  graph.find((n) => n["@type"] === t) as Record<string, unknown>

describe("homeJsonLd", () => {
  test("describes the organisation, the site and the app", () => {
    expect(graph.map((n) => n["@type"])).toEqual([
      "Organization",
      "WebSite",
      "MobileApplication",
    ])
  })

  test("the app links to both real stores and is free to download", () => {
    const app = byType("MobileApplication")
    expect(app.sameAs).toEqual([APP_STORE_URL, PLAY_STORE_URL])
    expect(app.offers).toEqual({
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    })
    expect(app.description).toBe(SITE_DESCRIPTION)
  })

  test("never claims a rating", () => {
    // Rating fields only: a plain /rating/ would also match "operatingSystem"
    expect(JSON.stringify(homeJsonLd())).not.toMatch(
      /aggregateRating|ratingValue|reviewCount/
    )
  })

  test("the organisation lists every official profile and lives on the site's domain", () => {
    const org = byType("Organization")
    expect(org.sameAs).toEqual(Object.values(SOCIAL_URLS))
    expect(String(org.url)).toBe(SITE_URL)
    expect(String(org.logo).startsWith(SITE_URL)).toBe(true)
  })
})
