import { describe, expect, test } from "bun:test"
import { planRows } from "./plans"

const allCopy = planRows.flatMap((r) => [r.name, r.about, r.free ?? "", r.plus])

describe("planRows", () => {
  test("Trusted Bridge is Plus only, since the free allowance can't be reached", () => {
    expect(planRows.find((r) => r.id === "bridge")?.free).toBeNull()
  })

  test("talk and music are counted in credits, never minutes", () => {
    const credited = planRows.filter((r) =>
      ["talk", "pieces", "credits"].includes(r.id)
    )
    expect(credited).toHaveLength(3)
    for (const row of credited)
      expect([row.about, row.free ?? "", row.plus].join(" ")).not.toMatch(
        /minute/i
      )
  })

  test("crisis support is never a plan row", () => {
    expect(allCopy.some((c) => /crisis/i.test(c))).toBe(false)
  })

  test("uses only public vocabulary", () => {
    for (const banned of [
      /\becho\b/i,
      /glimpse/i,
      /clinical/i,
      /\bpicks?\b/i,
      /\bchooses\b/i,
      /nothing is kept/i,
    ]) {
      expect(allCopy.filter((c) => banned.test(c))).toEqual([])
    }
  })

  test("row ids are unique", () => {
    expect(new Set(planRows.map((r) => r.id)).size).toBe(planRows.length)
  })
})
