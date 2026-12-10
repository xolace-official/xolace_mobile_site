"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import type { FaqCategory } from "@/lib/faq-data"
import { FaqAnswer } from "@/components/faq/faq-answer"
import { PlusMinus } from "@/components/shared/plus-minus"
import { Body, ledgerButton, textStyles } from "@/components/shared/ledger"

type Props = {
  categories: FaqCategory[]
  // ids of the questions that match the search; null when there is no search
  matches: Set<string> | null
  query: string
}

const tabClass =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-ui font-medium whitespace-nowrap transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"

// Topic tabs over one topic's questions. Every topic and answer is in the server HTML (the others are `hidden`), for
// crawlers and AI search. A search sets the tabs aside and shows the matches from every topic, under their names.
// Answers are native <details> sharing one name, so one is open at a time; the open animation is .faq-item in
// globals.css.
export function FaqList({ categories, matches, query }: Props) {
  const [topic, setTopic] = useState(categories[0].id)
  const tabs = useRef<HTMLDivElement>(null)
  const searching = matches !== null

  // A link to /faq#<question> or /faq#<topic> opens that topic, and that question
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      const owner = categories.find(
        (c) => c.id === id || c.items.some((i) => i.id === id)
      )
      if (!owner) return
      setTopic(owner.id)
      // On phones the tabs scroll sideways: bring this topic's tab into view, moving only the row (the app's Pieces
      // Help link lands here on a phone)
      const row = tabs.current
      const tab = row?.querySelector<HTMLElement>(`#tab-${owner.id}`)
      if (row && tab) {
        const r = row.getBoundingClientRect()
        const t = tab.getBoundingClientRect()
        row.scrollLeft += t.left - r.left - (r.width - t.width) / 2
      }
      const item = document.getElementById(id)
      if (item instanceof HTMLDetailsElement) item.open = true
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ block: "start" })
      )
    }
    open()
    window.addEventListener("hashchange", open)
    return () => window.removeEventListener("hashchange", open)
  }, [categories])

  // Arrow keys, Home and End move between tabs, as a tab list should
  const onKey = (e: KeyboardEvent) => {
    const i = categories.findIndex((c) => c.id === topic)
    const next = {
      ArrowRight: i + 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: categories.length - 1,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const id = categories[(next + categories.length) % categories.length].id
    setTopic(id)
    const tab = tabs.current?.querySelector<HTMLElement>(`#tab-${id}`)
    tab?.focus()
    tab?.scrollIntoView({ block: "nearest", inline: "center" })
  }

  return (
    // Close enough to the search to read as its results, with a clear break from the hero
    <div className="mt-16 md:mt-20">
      <div
        ref={tabs}
        role="tablist"
        aria-label="FAQ topics"
        onKeyDown={onKey}
        hidden={searching}
        className="mb-10 flex gap-2 overflow-x-auto p-px [scrollbar-width:none] md:mb-12 md:flex-wrap md:justify-center md:overflow-visible"
      >
        {categories.map((c) => {
          const Icon = c.icon
          const on = c.id === topic
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={on}
              aria-controls={c.id}
              tabIndex={on ? 0 : -1}
              onClick={() => setTopic(c.id)}
              className={cn(
                tabClass,
                on
                  ? "bg-secondary text-primary ring-1 ring-border"
                  : "text-muted-foreground ring-1 ring-border hover:bg-secondary/60 hover:text-foreground"
              )}
            >
              <Icon aria-hidden className="size-4" />
              {c.label}
            </button>
          )
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {searching &&
          `${matches.size} ${matches.size === 1 ? "question matches" : "questions match"}`}
      </p>

      {searching && matches.size === 0 && (
        <div className="flex flex-col items-start gap-6">
          <Body>
            Nothing matches &ldquo;{query.trim()}&rdquo;. Ask us, and a person
            on the team will answer.
          </Body>
          <a
            href="mailto:support@xolaceinc.com"
            className={cn(ledgerButton.secondary, "font-medium")}
          >
            <Mail aria-hidden className="size-4" />
            Email support
          </a>
        </div>
      )}

      <div className="flex flex-col gap-16">
        {categories.map((c) => {
          const Icon = c.icon
          const shown = searching
            ? c.items.some((i) => matches.has(i.id))
            : c.id === topic
          return (
            <section
              key={c.id}
              id={c.id}
              role={searching ? undefined : "tabpanel"}
              aria-labelledby={searching ? `${c.id}-title` : `tab-${c.id}`}
              hidden={!shown}
              className="scroll-mt-28"
            >
              {/* The tab names the topic; during a search the name shows above its matches */}
              <div
                className={cn(
                  "mb-4 flex items-center gap-3",
                  !searching && "sr-only"
                )}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-primary ring-1 ring-border">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h2 id={`${c.id}-title`} className={textStyles.cardHeading}>
                  {c.label}
                </h2>
              </div>

              <div className="border-t border-border">
                {c.items.map((item) => (
                  <details
                    key={item.id}
                    id={item.id}
                    // One shared name: opening an answer closes the one that was open, across every topic
                    name="faq"
                    hidden={searching ? !matches.has(item.id) : undefined}
                    className="faq-item group/faq scroll-mt-28 border-b border-border"
                  >
                    <summary className="group/faq-q flex min-h-11 cursor-pointer list-none items-center justify-between gap-8 rounded-md py-6 text-left focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                      <h3 className={textStyles.cardHeading}>
                        {item.question}
                      </h3>
                      <PlusMinus on="details" />
                    </summary>
                    <FaqAnswer
                      item={item}
                      className={cn(textStyles.body, "max-w-2xl pr-8 pb-6")}
                    />
                  </details>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
