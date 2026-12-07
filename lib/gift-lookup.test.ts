import { describe, expect, mock, test } from "bun:test"
import {
  giftTitle,
  lookupGift,
  lookupUrl,
  normalizeGiftCode,
  VISITOR_HEADER,
  visitorIpFrom,
} from "./gift-lookup"

const BASE = "https://example.convex.site"
const SECRET = "test-secret"

type Fetcher = (url: URL | RequestInfo, init?: RequestInit) => Promise<Response>

function respond(status: number, body: unknown) {
  return mock<Fetcher>(
    async () =>
      new Response(typeof body === "string" ? body : JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json" },
      })
  )
}

function asFetch(fn: Fetcher) {
  return fn as unknown as typeof fetch
}

function lookup(code: string, fetcher: Fetcher, visitorIp?: string) {
  return lookupGift(code, {
    baseUrl: BASE,
    secret: SECRET,
    fetcher: asFetch(fetcher),
    visitorIp,
  })
}

describe("normalizeGiftCode", () => {
  test("reads a code however it was typed or linked", () => {
    for (const typed of [
      "K7QX-29PM",
      "k7qx29pm",
      "k7qx 29pm",
      "K7QX.29PM",
      "K7QX%2029PM",
    ])
      expect(normalizeGiftCode(typed)).toBe("K7QX-29PM")
  })

  test("rejects anything that can't be a code", () => {
    for (const typed of [
      "",
      "K7QX-29P",
      "K7QX-29PMM",
      "K0QX-29PM",
      "K7QX-I9PM",
      "../etc",
      "%E0%A4%A",
    ])
      expect(normalizeGiftCode(typed)).toBeNull()
  })
})

describe("lookupUrl", () => {
  test("posts to the backend's lookup route", () => {
    expect(lookupUrl(BASE)?.toString()).toBe(`${BASE}/gifts/lookup`)
  })

  test("refuses a base that isn't http(s)", () => {
    expect(lookupUrl("not a url")).toBeNull()
    expect(lookupUrl("ftp://example.com")).toBeNull()
  })
})

describe("lookupGift", () => {
  test("sends the code in the body with the secret and the visitor's address", async () => {
    const fetcher = respond(200, {
      kind: "credits",
      credits: 240,
      claimable: true,
    })
    await lookup("k7qx 29pm", fetcher, "203.0.113.7")

    const [url, init] = fetcher.mock.calls[0]
    expect(String(url)).toBe(`${BASE}/gifts/lookup`)
    expect(init?.method).toBe("POST")
    expect(init?.cache).toBe("no-store")
    expect(JSON.parse(String(init?.body))).toEqual({ code: "K7QX-29PM" })
    const headers = init?.headers as Record<string, string>
    expect(headers.Authorization).toBe(`Bearer ${SECRET}`)
    expect(headers[VISITOR_HEADER]).toBe("203.0.113.7")
  })

  test("returns a credit gift with its name and note", async () => {
    const result = await lookup(
      "K7QX-29PM",
      respond(200, {
        kind: "credits",
        credits: 1200,
        name: " Ama ",
        note: "Thinking of you.",
        claimable: true,
      })
    )
    expect(result).toEqual({
      status: "ok",
      code: "K7QX-29PM",
      gift: {
        kind: "credits",
        credits: 1200,
        name: "Ama",
        note: "Thinking of you.",
        claimable: true,
      },
    })
  })

  test("returns a Plus month, unsigned, that can't be claimed", async () => {
    const result = await lookup(
      "K7QX-29PM",
      respond(200, { kind: "plus_month", claimable: false })
    )
    expect(result).toEqual({
      status: "ok",
      code: "K7QX-29PM",
      gift: {
        kind: "plus_month",
        name: undefined,
        note: undefined,
        claimable: false,
      },
    })
  })

  test("a malformed code is not found, without a request", async () => {
    const fetcher = respond(200, {})
    expect(await lookup("nope", fetcher)).toEqual({ status: "not_found" })
    expect(fetcher).not.toHaveBeenCalled()
  })

  test("a 404 is not found", async () => {
    expect(
      await lookup("K7QX-29PM", respond(404, { error: "not_found" }))
    ).toEqual({
      status: "not_found",
    })
  })

  test("rate limits, errors and odd bodies keep the code on an unavailable page", async () => {
    for (const fetcher of [
      respond(429, { error: "rate_limited" }),
      respond(401, ""),
      respond(500, "oops"),
      respond(200, "not json"),
      respond(200, { kind: "credits", claimable: true }),
      mock<Fetcher>(async () => {
        throw new Error("timeout")
      }),
    ])
      expect(await lookup("K7QX-29PM", fetcher)).toEqual({
        status: "unavailable",
        code: "K7QX-29PM",
      })
  })

  test("without the backend's address or secret it never asks", async () => {
    const fetcher = respond(200, {})
    for (const options of [{ baseUrl: "" }, { secret: "" }])
      expect(
        await lookupGift("K7QX-29PM", {
          baseUrl: BASE,
          secret: SECRET,
          fetcher: asFetch(fetcher),
          ...options,
        })
      ).toEqual({ status: "unavailable", code: "K7QX-29PM" })
    expect(fetcher).not.toHaveBeenCalled()
  })
})

describe("visitorIpFrom", () => {
  test("takes the first hop of x-forwarded-for, else x-real-ip", () => {
    expect(
      visitorIpFrom(new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" }))
    ).toBe("203.0.113.7")
    expect(visitorIpFrom(new Headers({ "x-real-ip": "2001:db8::1" }))).toBe(
      "2001:db8::1"
    )
    expect(visitorIpFrom(new Headers())).toBeNull()
  })
})

describe("giftTitle", () => {
  test("names what the gift gives", () => {
    expect(giftTitle({ kind: "credits", credits: 3600, claimable: true })).toBe(
      "3,600 credits"
    )
    expect(giftTitle({ kind: "plus_month", claimable: true })).toBe(
      "A month of Xolace Plus"
    )
  })
})
