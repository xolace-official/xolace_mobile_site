"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { XolaceLogo } from "@/components/shared/xolace-logo"
import { MobileMenu } from "@/components/shared/mobile-menu"
import { DesktopNav } from "@/components/shared/desktop-nav"
import { ThemeSwitch } from "@/components/shared/theme-switch"
import { useScrollLock } from "@/hooks/use-scroll-lock"
import { useInertOutside } from "@/hooks/use-inert-outside"

const MENU_ID = "mobile-menu"
const HEADER_ID = "site-header"
// Scroll distance over which the glass fades in; at the top the bar is clear and shows the hero behind it
const GLASS_FADE_PX = 72

export function Navbar() {
  const pathname = usePathname()
  // Remembers which page the menu was opened on, so navigating closes it without an effect
  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null)
  const menuOpen = menuOpenOn === pathname
  const toggleRef = useRef<HTMLButtonElement>(null)

  // A motion value, not state: scrolling never re-renders the header
  const { scrollY } = useScroll()
  const glassOpacity = useTransform(scrollY, [0, GLASS_FADE_PX], [0, 1])

  const closeMenu = () => setMenuOpenOn(null)

  useScrollLock(menuOpen)
  useInertOutside(menuOpen, [HEADER_ID, MENU_ID])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setMenuOpenOn(null)
      toggleRef.current?.focus()
    }
    // The menu is phone-only; turning a tablet to a wide screen would otherwise leave the page locked under a hidden menu
    const wide = window.matchMedia("(min-width: 48rem)")
    const onWide = () => wide.matches && setMenuOpenOn(null)
    window.addEventListener("keydown", onKey)
    wide.addEventListener("change", onWide)
    return () => {
      window.removeEventListener("keydown", onKey)
      wide.removeEventListener("change", onWide)
    }
  }, [menuOpen])

  return (
    <>
      {/* With the menu open the bar takes the menu's solid background, so the two read as one surface */}
      <header
        id={HEADER_ID}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          menuOpen && "bg-background"
        )}
      >
        <motion.div
          aria-hidden
          className="liquid-glass absolute inset-0 isolate backdrop-blur-2xl backdrop-brightness-105 backdrop-saturate-200"
          style={{ opacity: menuOpen ? 0 : glassOpacity }}
        />
        {/* 56px on phones, 64px from md */}
        <div className="section-container-wide relative flex h-14 items-center justify-between gap-4 md:h-16">
          <div className="flex flex-1 items-center">
            <Link
              href="/"
              aria-label="Xolace home"
              onClick={closeMenu}
              className="rounded-md focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              {/* Scaled, not resized, on phones: one image and one download for both sizes */}
              <XolaceLogo
                size="sm"
                priority
                className="origin-left max-md:scale-80"
              />
            </Link>
          </div>

          <DesktopNav pathname={pathname} />

          <div className="flex shrink-0 items-center justify-end gap-1.5 md:flex-1">
            {/* The same light/dark switch on every screen size; there's no "Get the app" in the bar */}
            <ThemeSwitch />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpenOn(menuOpen ? null : pathname)}
              aria-expanded={menuOpen}
              aria-controls={MENU_ID}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              // A 44px touch target drawing a 36px circle, to match the theme switch; -m-1 keeps the layout at 36px
              className="group -m-1 grid size-11 place-items-center rounded-full outline-none [-webkit-tap-highlight-color:transparent] md:hidden"
            >
              <span className="liquid-glass-track grid size-9 place-items-center rounded-full text-muted-foreground transition-colors group-hover:text-foreground group-focus-visible:ring-2 group-focus-visible:ring-ring/50">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={menuOpen ? "close" : "open"}
                    initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="grid place-items-center"
                  >
                    {menuOpen ? (
                      <X className="size-4" />
                    ) : (
                      <Menu className="size-4" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        id={MENU_ID}
        open={menuOpen}
        pathname={pathname}
        onNavigate={closeMenu}
      />
    </>
  )
}
