"use client"

import { useMemo, useState } from "react"
import { faqAnswerText, faqCategories } from "@/lib/faq-data"
import { HeroGlow, Section } from "@/components/shared/ledger"
import { FaqHero } from "@/components/faq/faq-hero"
import { FaqList } from "@/components/faq/faq-list"

const ITEMS = faqCategories.flatMap((c) =>
  c.items.map((item) => ({
    id: item.id,
    text: `${item.question} ${faqAnswerText(item)}`.toLowerCase(),
  }))
)

// The hero and the questions are one section, so the search sits close to what it filters. They share one query;
// with no query every question shows, as in the server HTML
export function FaqBrowser() {
  const [query, setQuery] = useState("")
  const matches = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return null
    return new Set(
      ITEMS.filter((i) => words.every((w) => i.text.includes(w))).map(
        (i) => i.id
      )
    )
  }, [query])

  return (
    <Section
      width="landing"
      backdrop={
        <div aria-hidden className="absolute inset-0 mask-b-from-40%">
          <HeroGlow />
        </div>
      }
    >
      <FaqHero query={query} onQuery={setQuery} total={ITEMS.length} />
      <FaqList categories={faqCategories} matches={matches} query={query} />
    </Section>
  )
}
