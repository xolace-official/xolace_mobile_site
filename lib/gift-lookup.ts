import { z } from "zod"

// A gift link from the app is https://www.xolaceinc.com/gift/<code>. The page reads the gift from the app's
// Convex backend at POST {XOLACE_CONVEX_SITE_URL}/gifts/lookup (packages/backend/convex/gifts/lookup.ts in the
// app repo): what it gives, the name and note its giver signed it with, and whether it can still be claimed.
// Never anything about an account.

// The app's code alphabet: no 0/O or 1/I/L, eight characters, read out in two groups ("K7QX-29PM")
const CODE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"
const CODE_LENGTH = 8
const CODE_GROUP = 4
const CODE_SHAPE = new RegExp(`^[${CODE_ALPHABET}]{${CODE_LENGTH}}$`)
// What people type between the groups, or a keyboard swaps in: spaces, dashes, dots
const SEPARATORS = /[\s\-‐-―.]/g

// The code in its stored form ("k7qx 29pm" → "K7QX-29PM"), or null when it can't be one.
// Mirrors normalizeGiftCode in the app's packages/backend/convex/lib/shared.ts.
export function normalizeGiftCode(typed: string): string | null {
  let decoded = typed
  try {
    decoded = decodeURIComponent(typed)
  } catch {}
  const bare = decoded.replace(SEPARATORS, "").toUpperCase()
  if (!CODE_SHAPE.test(bare)) return null
  return `${bare.slice(0, CODE_GROUP)}-${bare.slice(CODE_GROUP)}`
}

// The backend leaves absent fields out; null or blank read as "not there" too
const optionalText = z
  .string()
  .nullish()
  .transform((v) => v?.trim() || undefined)

const giftSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("credits"),
    credits: z.number().int().positive(),
    name: optionalText,
    note: optionalText,
    claimable: z.boolean(),
  }),
  z.object({
    kind: z.literal("plus_month"),
    name: optionalText,
    note: optionalText,
    claimable: z.boolean(),
  }),
])

export type Gift = z.output<typeof giftSchema>

export type GiftLookupResult =
  | { status: "ok"; code: string; gift: Gift }
  // Unknown or malformed code: the visitor sees the same thing either way
  | { status: "not_found" }
  // Endpoint down, slow, rate limited, misconfigured or sent something unexpected. The code
  // itself may still be good, so the page keeps it on screen.
  | { status: "unavailable"; code: string }

export const LOOKUP_TIMEOUT_MS = 3000
export const LOOKUP_PATH = "/gifts/lookup"
// Where the backend reads the visitor's address, so one person's guesses never use up everyone's budget
export const VISITOR_HEADER = "X-Visitor-Ip"

type LookupOptions = {
  visitorIp?: string | null
  baseUrl?: string
  secret?: string
  fetcher?: typeof fetch
  timeoutMs?: number
}

export function lookupUrl(baseUrl: string): URL | null {
  let url: URL
  try {
    url = new URL(LOOKUP_PATH, baseUrl)
  } catch {
    return null
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null
  return url
}

export async function lookupGift(
  typed: string,
  {
    visitorIp,
    baseUrl = process.env.XOLACE_CONVEX_SITE_URL,
    secret = process.env.GIFT_LOOKUP_SECRET,
    fetcher = fetch,
    timeoutMs = LOOKUP_TIMEOUT_MS,
  }: LookupOptions = {}
): Promise<GiftLookupResult> {
  const code = normalizeGiftCode(typed)
  if (!code) return { status: "not_found" }

  const url = baseUrl ? lookupUrl(baseUrl) : null
  if (!url || !secret) return { status: "unavailable", code }

  const headers: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
    Authorization: `Bearer ${secret}`,
  }
  if (visitorIp) headers[VISITOR_HEADER] = visitorIp

  try {
    // The code goes in the body, out of request logs. Never cached: whether it can be claimed changes.
    const response = await fetcher(url, {
      method: "POST",
      headers,
      body: JSON.stringify({ code }),
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
    })

    if (response.status === 404) return { status: "not_found" }
    if (!response.ok) return { status: "unavailable", code }

    const parsed = giftSchema.safeParse(await response.json())
    if (!parsed.success) return { status: "unavailable", code }
    return { status: "ok", code, gift: parsed.data }
  } catch {
    return { status: "unavailable", code }
  }
}

// The visitor's address as Vercel passes it: the first hop of x-forwarded-for, else x-real-ip
export function visitorIpFrom(headers: Pick<Headers, "get">): string | null {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  return forwarded || headers.get("x-real-ip")?.trim() || null
}

const numberFormat = new Intl.NumberFormat("en-US")

// What the gift gives, as its heading says it
export function giftTitle(gift: Gift): string {
  return gift.kind === "credits"
    ? `${numberFormat.format(gift.credits)} credits`
    : "A month of Xolace Plus"
}
