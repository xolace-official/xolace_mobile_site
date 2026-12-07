import { PRESS_FACTS, PRESS_SUMMARY } from "@/lib/press"
import { cn } from "@/lib/utils"
import { Lead, Section, textStyles } from "@/components/shared/ledger"
import { CopyButton } from "@/components/shared/copy-button"

// The paragraph to copy, then the facts as a list (label left, value right from md)
export function PressBoilerplate() {
  return (
    <Section
      id="brief"
      width="landing"
      className="scroll-mt-16"
      title="Xolace, in brief."
      description="Use these as they are. Each one is checked against what the app does today."
    >
      <div className="flex flex-col gap-6 rounded-2xl border border-border/60 bg-xo-surface-lowest p-6 md:p-10">
        <div className="flex items-center justify-between gap-4">
          <p className="text-ui font-medium text-foreground">
            In one paragraph
          </p>
          <CopyButton text={PRESS_SUMMARY} label="the paragraph" />
        </div>
        <Lead className="max-w-none text-foreground">{PRESS_SUMMARY}</Lead>
      </div>

      <dl className="mt-12 border-t border-border md:mt-16">
        {PRESS_FACTS.map(({ label, value }) => (
          <div
            key={label}
            className="flex flex-col gap-1 border-b border-border py-4 md:grid md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8 md:py-5"
          >
            <dt className={textStyles.body}>{label}</dt>
            <dd className={cn(textStyles.body, "text-foreground")}>{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
