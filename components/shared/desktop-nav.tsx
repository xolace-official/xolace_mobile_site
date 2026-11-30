"use client"

import Link from "next/link"
import { useState } from "react"
import { LayoutGroup, motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { SoonTag } from "@/components/shared/soon-tag"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  PRIMARY_NAV,
  isActivePath,
  isGroupActive,
  isNavGroup,
  type NavLink,
} from "@/lib/navigation"

// One class for every item, link or dropdown trigger, so size, padding and colour can't drift apart.
// The overrides beat the primitives' own `text-xs`, `hover:bg-muted` and `data-active` backgrounds: the sliding pill is the only background.
function navItemClass({ active, lit }: { active: boolean; lit: boolean }) {
  return cn(
    "relative isolate inline-flex h-9 items-center gap-1 rounded-full bg-transparent px-3 py-0 text-ui font-medium transition-colors outline-none hover:bg-transparent focus:bg-transparent focus-visible:ring-2 focus-visible:ring-ring/50 lg:px-4 data-open:bg-transparent data-open:hover:bg-transparent data-open:focus:bg-transparent data-active:bg-transparent data-active:hover:bg-transparent data-active:focus:bg-transparent [&>svg]:size-3.5 [&>svg]:opacity-70",
    active ? "text-primary" : lit ? "text-foreground" : "text-muted-foreground"
  )
}

// One raised pill that glides to whichever item is hovered, focused or open, and rests on the current page.
// Shared layout via layoutId: only transform animates, so it stays on the compositor.
function SlidingPill() {
  return (
    <motion.span
      layoutId="nav-pill"
      aria-hidden
      initial={false}
      transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
      className="absolute inset-0 -z-10 rounded-full bg-background shadow-sm ring-1 shadow-foreground/10 ring-border"
    />
  )
}

export function DesktopNav({ pathname }: { pathname: string }) {
  const [hovered, setHovered] = useState<string | null>(null)
  // Controlled so the pill can stay on an open dropdown after the pointer moves into its panel
  const [openItem, setOpenItem] = useState("")

  const activeKey =
    PRIMARY_NAV.map((entry) =>
      isNavGroup(entry)
        ? isGroupActive(pathname, entry) && entry.label
        : isActivePath(pathname, entry.href) && entry.href
    ).find(Boolean) || null
  const litKey = hovered ?? (openItem || activeKey)

  const track = (key: string) => ({
    onPointerEnter: () => setHovered(key),
    onFocus: () => setHovered(key),
  })

  return (
    <NavigationMenu
      viewport={false}
      aria-label="Main"
      value={openItem}
      onValueChange={setOpenItem}
      className="hidden md:flex"
    >
      <LayoutGroup id="desktop-nav">
        <NavigationMenuList
          // 40px, the same height as the theme switch beside it on desktop
          className="liquid-glass-track h-10 gap-0.5 rounded-full px-0.5"
          onPointerLeave={() => setHovered(null)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setHovered(null)
          }}
        >
          {PRIMARY_NAV.map((entry) => {
            if (!isNavGroup(entry)) {
              const active = isActivePath(pathname, entry.href)
              const lit = litKey === entry.href
              return (
                <NavigationMenuItem key={entry.href} {...track(entry.href)}>
                  {/* Classes go on the primitive, not the child: Slot joins class strings without merging, so its `text-xs` would win */}
                  <NavigationMenuLink
                    asChild
                    active={active}
                    className={navItemClass({ active, lit })}
                  >
                    <Link
                      href={entry.href}
                      aria-current={active ? "page" : undefined}
                    >
                      {lit && <SlidingPill />}
                      {entry.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              )
            }

            const active = isGroupActive(pathname, entry)
            const lit = litKey === entry.label
            return (
              // `static` makes the whole track the panel's anchor, so it centres under the pill
              <NavigationMenuItem
                key={entry.label}
                value={entry.label}
                className="static"
                {...track(entry.label)}
              >
                <NavigationMenuTrigger
                  className={navItemClass({ active, lit })}
                >
                  {lit && <SlidingPill />}
                  {entry.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent // mt-4 drops the panel just below the 64px bar
                  className="inset-x-0 mx-auto group-data-[viewport=false]/navigation-menu:mt-4 group-data-[viewport=false]/navigation-menu:rounded-2xl group-data-[viewport=false]/navigation-menu:bg-background group-data-[viewport=false]/navigation-menu:p-2 group-data-[viewport=false]/navigation-menu:shadow-lg group-data-[viewport=false]/navigation-menu:shadow-foreground/5 group-data-[viewport=false]/navigation-menu:ring-border md:w-fit"
                >
                  <ul className="grid w-[30rem] max-w-[calc(100vw-2rem)] grid-cols-2 gap-1">
                    {entry.children.map((child) => (
                      <li key={child.href}>
                        <DropdownLink
                          link={child}
                          active={isActivePath(pathname, child.href)}
                        />
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            )
          })}
        </NavigationMenuList>
      </LayoutGroup>
    </NavigationMenu>
  )
}

function DropdownLink({ link, active }: { link: NavLink; active: boolean }) {
  const { href, label, icon: Icon, external } = link
  const content = (
    <>
      {Icon && (
        <Icon
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground transition-colors group-hover/item:text-primary"
        />
      )}
      {label}
      {external && (
        <ArrowUpRight aria-hidden className="size-3.5 text-muted-foreground" />
      )}
    </>
  )
  const className = cn(
    "group/item flex items-center gap-3 rounded-xl px-3 py-2.5 text-ui font-medium hover:bg-foreground/[0.07] focus:bg-foreground/[0.07] in-data-[slot=navigation-menu-content]:rounded-xl data-active:bg-transparent data-active:hover:bg-foreground/[0.07] data-active:focus:bg-foreground/[0.07]",
    active ? "text-primary" : "text-foreground"
  )

  // No page yet: plain text, out of the tab order, so it can't be clicked or focused
  if (link.soon) {
    return (
      <span
        aria-disabled
        className="flex cursor-default items-center gap-3 rounded-xl px-3 py-2.5 text-ui font-medium text-muted-foreground"
      >
        {Icon && <Icon aria-hidden className="size-4 shrink-0" />}
        {label}
        <SoonTag className="ms-auto" />
      </span>
    )
  }

  return (
    <NavigationMenuLink asChild active={active} className={className}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        <Link href={href} aria-current={active ? "page" : undefined}>
          {content}
        </Link>
      )}
    </NavigationMenuLink>
  )
}
