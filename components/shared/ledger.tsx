import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Reveal } from "@/components/shared/reveal"

// The one type scale for the document pages (manifesto, pricing, safety): medium-weight headings, tight tracking, left-aligned.
// Server components on purpose, so client sections can import them without crossing the client boundary.

type TextProps = { children: ReactNode; className?: string; id?: string }

// The same styles as CardHeading and Body, for elements that can't be those components (an accordion trigger,
// a paragraph a shared renderer already owns). One source, so they never drift from the components.
export const textStyles = {
  // 36px phones, 48px tablet, 56px desktop: always one step under the home hero (40 / 56 / 72px)
  sectionHeading:
    "text-[2.25rem] leading-[1.1] font-medium tracking-[-0.02em] text-balance text-foreground md:text-5xl md:leading-[1.05] lg:text-[3.5rem] lg:tracking-[-0.025em]",
  cardHeading:
    "text-xl leading-snug font-medium tracking-[-0.01em] text-foreground md:text-[1.625rem] md:leading-[1.15]",
  body: "text-base leading-relaxed text-muted-foreground md:text-[1.0625rem]",
} as const

export function Eyebrow({ children, className }: TextProps) {
  return (
    <p
      className={cn(
        // Full muted colour, not faded: at 12px a faded label falls under 4.5:1 contrast
        "text-xs tracking-[0.14em] text-muted-foreground uppercase",
        className
      )}
    >
      {children}
    </p>
  )
}

export function DisplayHeading({ children, className }: TextProps) {
  return (
    <h1
      className={cn(
        "text-[2.5rem] leading-[1.05] font-medium tracking-[-0.025em] text-balance text-foreground md:text-[3.5rem] md:leading-[1.03] lg:text-[4rem] lg:tracking-[-0.03em]",
        className
      )}
    >
      {children}
    </h1>
  )
}

// `as="h3"` gives a sub-heading the section-title size (e.g. the steps in "Inside the app") while keeping the outline right;
// `as="p"` gives a line the section-title size without making it a heading (e.g. the manifesto's "Let me go to Xolace.")
export function SectionHeading({
  children,
  className,
  id,
  as: Tag = "h2",
}: TextProps & { as?: "h2" | "h3" | "p" }) {
  return (
    <Tag id={id} className={cn(textStyles.sectionHeading, className)}>
      {children}
    </Tag>
  )
}

// `as="p"` gives text the card-title size without making it a heading (e.g. a quoted moment)
export function CardHeading({
  children,
  className,
  as: Tag = "h3",
}: TextProps & { as?: "h3" | "p" }) {
  return <Tag className={cn(textStyles.cardHeading, className)}>{children}</Tag>
}

export function Lead({ children, className }: TextProps) {
  return (
    <p
      className={cn(
        "text-lg leading-[1.45] text-muted-foreground md:text-[1.375rem]",
        className
      )}
    >
      {children}
    </p>
  )
}

export function Body({ children, className }: TextProps) {
  return <p className={cn(textStyles.body, className)}>{children}</p>
}

// Soft rose and teal light behind a hero; the parent must be `relative`
type SectionHeaderProps = {
  title: ReactNode
  description?: ReactNode
  // Small uppercase label above the title; leave it out unless it adds something the title doesn't say
  eyebrow?: string
  // Put on the title, for the section's aria-labelledby
  id?: string
  align?: "start" | "center"
  className?: string
}

// The one header every section uses: optional eyebrow, the h2, an optional description, with the site's fixed gaps.
// Follow it with `sectionContentGap` on the section's content, so header-to-content spacing is the same everywhere.
export function SectionHeader({
  title,
  description,
  eyebrow,
  id,
  align = "start",
  className,
}: SectionHeaderProps) {
  const center = align === "center"
  return (
    <div
      className={cn(
        "flex flex-col",
        center ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <SectionHeading id={id} className={eyebrow ? "mt-6" : undefined}>
        {title}
      </SectionHeading>
      {description && (
        // max-w-xl keeps a description to about two lines on desktop rather than one long line across the page
        <Lead className={cn("mt-8 max-w-xl", center && "mx-auto")}>
          {description}
        </Lead>
      )}
    </div>
  )
}

// The gap between a section's header and its content, on every page
export const sectionContentGap = "mt-10 md:mt-12"

const sectionWidths = {
  default: "section-container",
  wide: "section-container-wide",
  narrow: "section-container-narrow",
  // The home page from #felt to #faq: 67rem of content, the width of the #flow pipeline row
  landing: "section-container-landing",
} as const

type SectionProps = {
  // Also the anchor for links (#id) and the base of the title's id for aria-labelledby
  id?: string
  title?: ReactNode
  description?: ReactNode
  eyebrow?: string
  align?: "start" | "center"
  width?: keyof typeof sectionWidths
  className?: string
  // Lines the header up with something narrower than the container, e.g. a centred content row
  headerClassName?: string
  // Decorative layers behind the content (glows, flourishes), drawn under the container; mark them aria-hidden
  backdrop?: ReactNode
  // The content runs the full screen width (e.g. a marquee) while the header keeps the page's width
  fullBleed?: boolean
  // For a section that places its own SectionHeader (e.g. beside its content): the id of that header's title
  labelledBy?: string
  children: ReactNode
}

// The wrapper every section uses: the site's section padding, a content width, an optional SectionHeader (which rises
// into place via Reveal the first time it's seen), and the standard gap before the content. Build sections with this instead of hand-typing padding, widths or gaps.
export function Section({
  id,
  title,
  description,
  eyebrow,
  align,
  width = "wide",
  className,
  headerClassName,
  backdrop,
  fullBleed = false,
  labelledBy,
  children,
}: SectionProps) {
  const titleId = title && id ? `${id}-title` : undefined
  const header = title ? (
    <Reveal className={headerClassName}>
      <SectionHeader
        id={titleId}
        title={title}
        description={description}
        eyebrow={eyebrow}
        align={align}
      />
    </Reveal>
  ) : null
  const container = cn(sectionWidths[width], "relative z-10")
  return (
    <section
      id={id}
      aria-labelledby={titleId ?? labelledBy}
      className={cn("section-spacing relative", className)}
    >
      {backdrop}
      {fullBleed ? (
        <>
          {header && <div className={container}>{header}</div>}
          <div className={cn("relative z-10", header && sectionContentGap)}>
            {children}
          </div>
        </>
      ) : (
        <div className={container}>
          {header}
          {header ? (
            <div className={sectionContentGap}>{children}</div>
          ) : (
            children
          )}
        </div>
      )}
    </section>
  )
}

export function HeroGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="animate-gentle-pulse absolute -top-24 left-[10%] size-[36rem] rounded-full bg-primary/[0.12] blur-[140px]" />
      <div className="absolute top-1/3 right-[5%] size-[26rem] rounded-full bg-accent/[0.07] blur-[130px]" />
    </div>
  )
}

export function Hairline({ className }: { className?: string }) {
  return <div aria-hidden className={cn("h-px bg-border", className)} />
}

// Label on the left, content on the right, a hairline above both: the repeating section pattern.
export function LedgerSection({
  id,
  label,
  children,
  className,
}: {
  id?: string
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn("section-spacing-tight", className)}>
      <div className="section-container-wide">
        <Hairline className="mb-10 md:mb-14" />
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
          <Eyebrow className="md:sticky md:top-28 md:self-start">
            {label}
          </Eyebrow>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </section>
  )
}

export const ledgerButton = {
  primary:
    // bg-primary-strong: white text on the bright pink measured 3.45:1; the deeper fill reads at 5.3:1
    "inline-flex items-center justify-center gap-2 rounded-full bg-primary-strong px-6 py-3 text-ui text-primary-foreground transition-colors hover:bg-primary-strong/90",
  ghost:
    "inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 px-6 py-3 text-ui text-primary transition-colors hover:bg-primary/[0.06]",
  // Neutral partner to primary: a soft translucent fill in the text colour, the same material as the navbar's track
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.06] px-6 py-3 text-ui text-foreground transition-colors hover:bg-foreground/[0.1]",
  link: "inline-flex items-center gap-1.5 text-ui text-primary transition-colors hover:text-primary/75",
}
