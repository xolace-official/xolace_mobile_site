import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { BELIEFS } from "@/lib/manifesto"
import { PlusMinus } from "@/components/shared/plus-minus"
import { Reveal } from "@/components/shared/reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Section,
  SectionHeader,
  ledgerButton,
  textStyles,
} from "@/components/shared/ledger"

const TITLE_ID = "beliefs-title"

// Five beliefs, one open at a time, the first open to start with. Header beside the list from lg up.
export function Beliefs() {
  return (
    <Section id="beliefs" width="landing" labelledBy={TITLE_ID}>
      <div className="grid gap-10 md:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
        <Reveal>
          <SectionHeader
            id={TITLE_ID}
            title="What we believe."
            description="Five things we hold to, whatever we build next."
          />
        </Reveal>
        <Accordion
          type="single"
          collapsible
          defaultValue={BELIEFS[0].title}
          className="border-t border-border"
        >
          {BELIEFS.map(({ icon: Icon, title, text, link }) => (
            <AccordionItem
              key={title}
              value={title}
              className="border-border **:data-[slot=accordion-content]:duration-300 **:data-[slot=accordion-content]:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:**:data-[slot=accordion-content]:animate-none"
            >
              <AccordionTrigger
                className={cn(
                  textStyles.cardHeading,
                  "group items-center gap-4 py-5 hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden md:gap-5 md:py-6"
                )}
              >
                <span
                  aria-hidden
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors duration-300 group-aria-expanded/accordion-trigger:bg-primary/10 group-aria-expanded/accordion-trigger:text-primary"
                >
                  <Icon className="size-5" strokeWidth={1.5} />
                </span>
                <span className="flex-1">{title}</span>
                <PlusMinus />
              </AccordionTrigger>
              <AccordionContent className="pb-0">
                <div className="flex animate-in flex-col items-start gap-4 pb-6 pl-15 duration-300 fade-in-0 motion-reduce:animate-none md:pl-16">
                  <p className={cn(textStyles.body, "max-w-xl")}>{text}</p>
                  {link && (
                    <Link
                      href={link.href}
                      className={cn(
                        ledgerButton.link,
                        "min-h-11 no-underline! hover:text-primary/75!"
                      )}
                    >
                      {link.text}
                      <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  )
}
