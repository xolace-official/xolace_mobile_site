import { describe, expect, test } from "bun:test"
import {
  annualSavingPercent,
  billingSummary,
  getPlusPrice,
  pieceCredits,
  piecePrice,
  pieceRange,
  plusPrices,
  pricingDescription,
} from "./pricing"

describe("getPlusPrice", () => {
  test("returns the USD price for global", () => {
    expect(getPlusPrice("global").currency).toBe("USD")
    expect(getPlusPrice("global").monthlyAmount).toBe(9.99)
    expect(getPlusPrice("global").annualAmount).toBe(49.99)
  })

  test("falls back to global when a region has no entry", () => {
    expect(getPlusPrice("gh")).toBe(plusPrices.global)
  })
})

describe("annualSavingPercent", () => {
  test("rounds down so the saving is never overstated (58.3% reads 58%)", () => {
    expect(annualSavingPercent()).toBe(58)
  })
})

describe("billingSummary", () => {
  test("yearly strikes through twelve monthly payments and leads with the trial", () => {
    expect(billingSummary(plusPrices.global, "annual")).toEqual({
      amount: "$49.99",
      per: "a year",
      struckThrough: "$119.88",
      note: "About $4 a month. Starts with a 7-day free trial.",
    })
  })

  test("monthly points to the computed yearly saving", () => {
    expect(billingSummary(plusPrices.global, "monthly")).toEqual({
      amount: "$9.99",
      per: "a month",
      note: "Paying yearly saves 58% and comes with a 7-day free trial.",
    })
  })
})

describe("a price change is a one-line edit", () => {
  test("every derived figure follows the two amounts", () => {
    const price = { ...plusPrices.global, monthlyAmount: 12, annualAmount: 60 }
    expect(billingSummary(price, "annual")).toEqual({
      amount: "$60.00",
      per: "a year",
      struckThrough: "$144.00",
      note: "About $5 a month. Starts with a 7-day free trial.",
    })
    expect(billingSummary(price, "monthly").note).toContain("saves 58%")
  })
})

describe("pricingDescription", () => {
  test("is built from the global price, so the metadata follows a price change", () => {
    expect(pricingDescription()).toContain("$9.99 a month or $49.99 a year")
  })
})

// The app's prices (backend lib/shared.ts, checked 2026-12-10): 30 s, 1, 2 and 3 min pieces.
describe("piecePrice", () => {
  test("costs what the app charges for each length", () => {
    expect(pieceCredits.lengthsS.map((s) => piecePrice(s))).toEqual([
      50, 100, 200, 300,
    ])
  })

  test("follows a different rate", () => {
    expect(piecePrice(30, { ...pieceCredits, perMinute: 120 })).toBe(60)
  })
})

describe("pieceRange", () => {
  test("gives the rate and the shortest and longest prices, ready to show", () => {
    expect(pieceRange()).toEqual({
      perMinute: "100",
      shortestS: 30,
      shortest: "50",
      longest: "300",
    })
  })

  test("formats thousands", () => {
    expect(pieceRange({ perMinute: 1200, lengthsS: [15, 600] }).longest).toBe(
      "12,000"
    )
  })
})
