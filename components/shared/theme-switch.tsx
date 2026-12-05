"use client"

import { useSyncExternalStore } from "react"
import { motion } from "motion/react"
import { Moon, Sun, type LucideIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"
import { centreOf, revealTheme } from "@/lib/theme-transition"

const OPTIONS: { value: "light" | "dark"; label: string; icon: LucideIcon }[] =
  [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
  ]

const noop = () => () => {}

// Light and dark side by side in the same recessed track as the desktop links; the current one sits on a raised pill
// that slides across when tapped. Used in the bar on every screen size: a 36px track on phones and 40px on desktop, icons only,
// each option with an invisible 44px touch area.
export function ThemeSwitch({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  // The theme is only known in the browser; until then no option is shown as current, so server and client HTML match
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false
  )
  const current = mounted ? resolvedTheme : undefined

  // The new theme spreads out as a circle from the option that was tapped
  const choose = (value: string, button: HTMLElement) => {
    if (value === current) return
    revealTheme(setTheme, value, centreOf(button))
  }

  return (
    <div
      role="group"
      aria-label="Theme"
      className={cn(
        // 36px on phones; 40px on desktop to match the link track
        "liquid-glass-track flex h-9 items-center gap-0.5 rounded-full px-0.5 md:h-10",
        className
      )}
    >
      {OPTIONS.map(({ value, label, icon: Icon }) => {
        const active = current === value
        return (
          <button
            key={value}
            type="button"
            aria-label={`${label} theme`}
            aria-pressed={active}
            onClick={(e) => choose(value, e.currentTarget)}
            className={cn(
              "relative isolate grid size-8 place-items-center rounded-full transition-colors outline-none [-webkit-tap-highlight-color:transparent] after:absolute after:-inset-1.5 focus-visible:ring-2 focus-visible:ring-ring/50 md:size-9",
              active
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {active && (
              <motion.span
                layoutId="theme-pill"
                aria-hidden
                initial={false}
                transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                className="absolute inset-0 -z-10 rounded-full bg-secondary shadow-sm ring-1 shadow-foreground/10 ring-border"
              />
            )}
            <Icon aria-hidden className="size-4" />
          </button>
        )
      })}
    </div>
  )
}
