import Image from "next/image"
import { FOUNDER_LETTER } from "@/lib/about"
import { founders } from "@/lib/team"
import { Body, CardHeading, Section } from "@/components/shared/ledger"

export const LETTER_ID = "letter"

const author = founders.find((f) => f.role.startsWith("CEO"))!

// The letter on a warm card: Nathaniel beside it (above it on phones), then his words
export function FounderLetter() {
  return (
    <Section
      id={LETTER_ID}
      width="landing"
      className="scroll-mt-16"
      title="Why we built it."
      description="A note from Nathaniel, our CEO, on where Xolace came from."
    >
      <article className="grid gap-8 rounded-2xl border border-border/60 bg-primary/[0.04] p-6 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-12 md:p-8 lg:p-12">
        <div className="flex items-center gap-4 md:flex-col md:items-start">
          {author.headshot && (
            <Image
              src={author.headshot}
              alt=""
              width={160}
              height={160}
              sizes="(min-width: 768px) 160px, 64px"
              className="size-16 rounded-2xl object-cover md:size-40"
            />
          )}
          <div>
            <p className="text-ui font-medium text-foreground">{author.name}</p>
            <p className="text-ui-sm text-muted-foreground">{author.role}</p>
          </div>
        </div>
        <div className="flex max-w-2xl flex-col gap-4">
          <CardHeading as="p">{FOUNDER_LETTER.opening}</CardHeading>
          {FOUNDER_LETTER.paragraphs.map((paragraph) => (
            <Body key={paragraph}>{paragraph}</Body>
          ))}
          <p className="mt-2 text-ui font-medium text-foreground">
            {author.name.split(" ")[0]}, {author.role}
          </p>
        </div>
      </article>
    </Section>
  )
}
