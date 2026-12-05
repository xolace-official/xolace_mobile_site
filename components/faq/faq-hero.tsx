"use client"

import { Search, X } from "lucide-react"
import { DisplayHeading, Lead } from "@/components/shared/ledger"

// Centred like every page hero; the h1 and its line render at once. The search box filters the questions below it,
// in the same section (FaqBrowser), so the search sits close to what it filters.
export function FaqHero({
  query,
  onQuery,
  total,
}: {
  query: string
  onQuery: (q: string) => void
  total: number
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <DisplayHeading className="max-w-3xl">
        Questions worth asking.
      </DisplayHeading>
      <Lead className="mt-8 max-w-2xl">
        Short, honest answers. Where there&apos;s more to say, we link to the
        page that says it.
      </Lead>
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="relative mt-10 w-full max-w-xl"
      >
        <label htmlFor="faq-search" className="sr-only">
          Search the questions
        </label>
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={`Search ${total} questions`}
          autoComplete="off"
          className="h-14 w-full rounded-full border border-border bg-xo-surface-lowest ps-12 pe-14 text-ui text-foreground transition-colors outline-none placeholder:text-muted-foreground hover:border-foreground/25 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQuery("")}
            aria-label="Clear the search"
            className="absolute top-1/2 right-1.5 grid size-11 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
          >
            <X aria-hidden className="size-4" />
          </button>
        )}
      </form>
    </div>
  )
}
