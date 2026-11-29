"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FaqAnswer } from "@/components/faq/faq-answer"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Section, ledgerButton, textStyles } from "@/components/shared/ledger"
import { cn } from "@/lib/utils"
import { homeFaqItems } from "@/lib/faq-data"

// Read once: the same data /faq and the FAQ JSON-LD use, so the wording can't drift
const items = homeFaqItems()

// "Questions, answered.": the last doubts before downloading. Six questions; the other sixteen live on /faq.
export function LandingFaq() {
  return (
    <Section
      id="faq"
      width="default"
      className="overflow-hidden"
      title="Questions, answered."
      description="The ones people ask before they download."
      backdrop={
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 select-none"
        >
          <div className="animate-gentle-pulse absolute -top-40 -right-20 h-[600px] w-[600px] rounded-full bg-primary/[0.05] blur-[160px]" />
          <div className="animate-gentle-pulse absolute bottom-0 left-1/4 h-[500px] w-[500px] rounded-full bg-accent/[0.04] blur-[140px] [animation-delay:3s]" />
        </div>
      }
    >
      <div className="max-w-3xl">
        <Accordion type="single" collapsible className="border-t border-border">
          {items.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="border-border"
            >
              <AccordionTrigger
                className={cn(
                  textStyles.cardHeading,
                  "items-center gap-8 py-6 hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5"
                )}
              >
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-0">
                <FaqAnswer
                  item={item}
                  className={cn(textStyles.body, "max-w-2xl pr-8 pb-6")}
                />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <Link href="/faq" className={cn(ledgerButton.link, "mt-8")}>
          See all questions
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </Section>
  )
}
