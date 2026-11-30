"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, useReducedMotion, type Variants } from "motion/react"
import {
  ArrowUpRight,
  ChevronRight,
  Phone,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { SoonTag } from "@/components/shared/soon-tag"
import { CrisisLineList } from "@/components/shared/crisis-lines"
import { DANGER_LINE } from "@/lib/crisis-resources"
import { useStoreUrl } from "@/hooks/use-store-url"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  PRIMARY_NAV,
  isActivePath,
  isGroupActive,
  isNavGroup,
  GET_APP_LINK,
  type NavLink,
} from "@/lib/navigation"

type MobileMenuProps = {
  id: string
  open: boolean
  pathname: string
  onNavigate: () => void
}

const ease = [0.16, 1, 0.3, 1] as const

// The sheet unrolls from under the bar (clip-path, so nothing reflows) while its rows drop in one after another;
// closing reverses it, rows first, then the sheet rolls back up
const sheetVariants: Variants = {
  open: {
    visibility: "visible",
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 0.5,
      ease,
      delayChildren: 0.08,
      staggerChildren: 0.035,
    },
  },
  closed: {
    clipPath: "inset(0% 0% 100% 0%)",
    transition: {
      duration: 0.38,
      ease: [0.7, 0, 0.84, 0],
      delay: 0.06,
      staggerChildren: 0.015,
      staggerDirection: -1,
    },
    transitionEnd: { visibility: "hidden" },
  },
}

const instant: Variants = {
  open: {
    visibility: "visible",
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0 },
  },
  closed: {
    clipPath: "inset(0% 0% 100% 0%)",
    transition: { duration: 0 },
    transitionEnd: { visibility: "hidden" },
  },
}

const itemVariants: Variants = {
  open: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
  closed: { opacity: 0, y: -10, transition: { duration: 0.15 } },
}

// Every row, link or dropdown, shares this shape so the card reads as one list
const rowClass =
  "flex min-h-14 w-full items-center gap-3 px-4 text-ui font-medium transition-colors outline-none [-webkit-tap-highlight-color:transparent] focus-visible:bg-foreground/[0.05] active:bg-foreground/[0.05]"

// Full-screen sheet under the 56px phone bar, the same solid surface as the bar while open, so the two read as one.
// Every entry is a row in one card: a link opens its page, a dropdown expands in place with its links as indented rows,
// so any number of dropdowns looks the same.
// `inert` keeps the closed sheet out of the tab order and away from screen readers;
// `data-lenis-prevent` lets it scroll natively on the landing page, where Lenis owns the wheel.
export function MobileMenu({
  id,
  open,
  pathname,
  onNavigate,
}: MobileMenuProps) {
  const reduceMotion = useReducedMotion()
  const router = useRouter()

  // The dropdown containing the current page starts open
  const openGroups = PRIMARY_NAV.filter(
    (entry) => isNavGroup(entry) && isGroupActive(pathname, entry)
  ).map((entry) => entry.label)

  return (
    <motion.div
      id={id}
      inert={!open}
      initial={false}
      animate={open ? "open" : "closed"}
      variants={reduceMotion ? instant : sheetVariants}
      data-lenis-prevent
      // Focus moves to the first link once the sheet is fully shown, so keyboard and screen-reader users start inside it
      onAnimationComplete={(definition) => {
        if (definition !== "open") return
        const sheet = document.getElementById(id)
        if (sheet && !sheet.contains(document.activeElement)) {
          sheet.querySelector<HTMLElement>("a")?.focus({ preventScroll: true })
        }
      }}
      className="fixed inset-x-0 top-14 bottom-0 z-[60] overflow-y-auto overscroll-contain bg-background md:hidden"
    >
      <nav
        aria-label="Mobile"
        className="section-container-wide flex min-h-full flex-col gap-8 pt-2 pb-[max(2rem,env(safe-area-inset-bottom))]"
      >
        {/* One dropdown open at a time: opening another closes the first */}
        <Accordion
          type="single"
          collapsible
          defaultValue={openGroups[0]}
          className="overflow-hidden rounded-2xl bg-xo-surface-lowest"
        >
          {PRIMARY_NAV.map((entry) => {
            if (!isNavGroup(entry)) {
              const active = isActivePath(pathname, entry.href)
              return (
                <motion.div
                  key={entry.href}
                  variants={itemVariants}
                  className="border-b border-border/60 last:border-b-0"
                >
                  <MenuLink
                    link={entry}
                    active={active}
                    onNavigate={onNavigate}
                    className={cn(
                      rowClass,
                      active ? "text-primary" : "text-foreground"
                    )}
                  >
                    <IconTile icon={entry.icon} active={active} />
                    {entry.label}
                    <ChevronRight
                      aria-hidden
                      className="ms-auto size-4 text-muted-foreground/60"
                    />
                  </MenuLink>
                </motion.div>
              )
            }

            const active = isGroupActive(pathname, entry)
            return (
              <motion.div
                key={entry.label}
                variants={itemVariants}
                className="border-b border-border/60 last:border-b-0"
              >
                <AccordionItem value={entry.label} className="border-0">
                  <AccordionTrigger
                    className={cn(
                      rowClass,
                      "rounded-none border-0 py-0 hover:no-underline focus-visible:ring-0 **:data-[slot=accordion-trigger-icon]:text-muted-foreground/60",
                      active ? "text-primary" : "text-foreground"
                    )}
                  >
                    <IconTile icon={entry.icon} active={active} />
                    {entry.label}
                  </AccordionTrigger>
                  <AccordionContent className="pt-0 pb-2 [&_a]:no-underline">
                    {/* ms-8 puts the guide line under the centre of the parent's 32px icon tile */}
                    <ul className="ms-8">
                      {entry.children.map((child) => (
                        <li
                          key={child.href}
                          // ::after is the guide line (reaching up to the icon on the first item, stopping at the last
                          // branch); ::before is the branch to each link, pink for the current page
                          className="relative before:absolute before:start-0 before:top-1/2 before:h-px before:w-3.5 before:bg-foreground/15 after:absolute after:start-0 after:top-0 after:bottom-0 after:w-px after:bg-foreground/15 first:after:-top-3 last:after:bottom-1/2 has-[[aria-current=page]]:before:h-0.5 has-[[aria-current=page]]:before:bg-primary"
                        >
                          <SubRow
                            link={child}
                            active={isActivePath(pathname, child.href)}
                            onNavigate={onNavigate}
                          />
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            )
          })}
          <motion.div variants={itemVariants}>
            <GetAppRow
              onNavigate={onNavigate}
              onJump={() => router.push(GET_APP_LINK.href)}
            />
          </motion.div>
        </Accordion>

        {/* Help one tap away on every page: real lines for the visitor's region, never behind a link to read first */}
        <motion.section
          variants={itemVariants}
          aria-labelledby="menu-crisis"
          className="rounded-2xl border border-accent/25 bg-accent/[0.06] p-4"
        >
          <h2
            id="menu-crisis"
            className="flex items-center gap-2 text-ui font-medium text-foreground"
          >
            <Phone aria-hidden className="size-4 text-accent" />
            Need to talk to someone now?
          </h2>
          <CrisisLineList
            className="mt-2 flex flex-col gap-1 text-ui text-muted-foreground"
            linkClassName="font-medium text-foreground underline underline-offset-2"
          />
          <p className="mt-3 text-xs text-muted-foreground">{DANGER_LINE}</p>
        </motion.section>
      </nav>
    </motion.div>
  )
}

function IconTile({
  icon: Icon,
  active,
}: {
  icon?: LucideIcon
  active: boolean
}) {
  if (!Icon) return null
  return (
    <span
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-lg",
        active
          ? "bg-primary/10 text-primary"
          : "bg-background text-muted-foreground"
      )}
    >
      <Icon aria-hidden className="size-4" />
    </span>
  )
}

type ItemProps = { link: NavLink; active: boolean; onNavigate: () => void }

// External links open in a new tab and leave the menu open; internal ones close it
function MenuLink({
  link,
  active,
  onNavigate,
  className,
  children,
}: ItemProps & { className: string; children: React.ReactNode }) {
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    )
  }
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={className}
    >
      {children}
    </Link>
  )
}

// Text only and shifted in off the guide line, so sub-options read as children of their row, not as more main rows
function SubRow(props: ItemProps) {
  const { link, active } = props
  // No page yet: plain text with a "Soon" label, so a tap does nothing and the menu stays open
  if (link.soon) {
    return (
      <span
        aria-disabled
        className="flex min-h-11 items-center gap-2 ps-6 pe-4 text-ui text-muted-foreground"
      >
        {link.label}
        <SoonTag />
      </span>
    )
  }
  return (
    <MenuLink
      {...props}
      className={cn(
        "flex min-h-11 items-center gap-1.5 ps-6 pe-4 text-ui transition-colors outline-none [-webkit-tap-highlight-color:transparent] focus-visible:bg-foreground/[0.05] active:text-foreground",
        active ? "font-medium text-primary" : "text-muted-foreground"
      )}
    >
      {link.label}
      {link.external && (
        <ArrowUpRight aria-hidden className="size-3.5 opacity-70" />
      )}
    </MenuLink>
  )
}

// On an iPhone/iPad or Android phone this goes straight to the visitor's own store; anywhere else (or before the
// device is known) it goes to the home page's download section, which offers both stores.
// Same tab on purpose: the phone hands store links to the App Store or Play Store app and leaves this page as it was.
function GetAppRow({
  onNavigate,
  onJump,
}: {
  onNavigate: () => void
  onJump: () => void
}) {
  const storeUrl = useStoreUrl()
  const className = cn(rowClass, "text-foreground")
  const content = (
    <>
      <IconTile icon={GET_APP_LINK.icon} active />
      {GET_APP_LINK.label}
      <ChevronRight
        aria-hidden
        className="ms-auto size-4 text-muted-foreground/60"
      />
    </>
  )

  if (storeUrl) {
    return (
      <a href={storeUrl} onClick={onNavigate} className={className}>
        {content}
      </a>
    )
  }
  return (
    <Link
      href={GET_APP_LINK.href}
      onClick={(e) => {
        // Close first, then jump: while the menu is open the page is locked, and unlocking restores the
        // old scroll position, which would cancel a same-page jump to #download on the home page
        e.preventDefault()
        onNavigate()
        setTimeout(onJump, 0)
      }}
      className={className}
    >
      {content}
    </Link>
  )
}
