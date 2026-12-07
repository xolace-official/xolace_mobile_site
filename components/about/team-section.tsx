import Image from "next/image"
import { founders, type Founder } from "@/lib/team"
import { Body, CardHeading, Eyebrow, Section } from "@/components/shared/ledger"

function FounderPhoto({ founder }: { founder: Founder }) {
  if (founder.headshot) {
    return (
      <Image
        src={founder.headshot}
        alt=""
        width={88}
        height={88}
        sizes="88px"
        className="size-18 rounded-full object-cover md:size-22"
      />
    )
  }
  // No photo yet: the initial on a tile the same size
  return (
    <span
      aria-hidden
      className="grid size-18 place-items-center rounded-full bg-secondary text-2xl font-medium text-foreground md:size-22 md:text-3xl"
    >
      {founder.initials}
    </span>
  )
}

export function TeamSection() {
  return (
    <Section
      id="team"
      width="landing"
      title="The people behind it."
      description="We built Xolace for ourselves and the people closest to us first. Every decision starts with one question: would we trust this with them?"
    >
      <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
        {founders.map((founder) => (
          <li
            key={founder.name}
            className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-xo-surface-lowest p-6 md:p-8"
          >
            <FounderPhoto founder={founder} />
            <div>
              <CardHeading>{founder.name}</CardHeading>
              <Eyebrow className="mt-2">{founder.role}</Eyebrow>
            </div>
            <Body>{founder.bio}</Body>
          </li>
        ))}
      </ul>
    </Section>
  )
}
