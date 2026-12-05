"use client"

import { m as motion } from "motion/react"
import { Moon } from "lucide-react"
import { NIGHT_NOTIFICATIONS } from "@/lib/manifesto"

const STARS = [
  "top-[8%] left-[14%]",
  "top-[14%] left-[72%]",
  "top-[22%] left-[40%]",
  "top-[6%] left-[56%]",
  "top-[30%] left-[86%]",
  "top-[18%] left-[8%]",
]

// A phone at 2am: always drawn in the dark palette (`dark`), whatever the site theme, because it's night on it.
// The notifications arrive one by one the first time it's seen; under reduced motion they're simply there.
export function LockScreen() {
  return (
    <div
      aria-hidden
      className="dark relative mx-auto flex w-full max-w-[21rem] flex-col items-center overflow-hidden rounded-[2.5rem] border border-border bg-gradient-to-b from-xo-surface-bright to-xo-surface-lowest px-4 pt-10 pb-6 text-foreground md:px-5 md:pt-12 md:pb-8"
    >
      {STARS.map((position, i) => (
        <span
          key={position}
          className={`animate-twinkle absolute size-0.5 rounded-full bg-foreground ${position}`}
          style={{ animationDelay: `${i * 0.7}s` }}
        />
      ))}
      <p className="relative text-xs text-muted-foreground">Tuesday</p>
      <p className="relative mt-1 text-[3.5rem] leading-none font-medium tracking-[-0.03em] md:text-[4.5rem]">
        2:04
      </p>
      <ul className="relative mt-8 flex w-full flex-col gap-2">
        {NIGHT_NOTIFICATIONS.map((line, i) => (
          <motion.li
            key={line}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px 0px" }}
            transition={{
              duration: 0.7,
              delay: 0.4 + i * 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex items-center gap-3 rounded-2xl border border-foreground/10 bg-foreground/[0.07] px-3.5 py-3 text-left text-sm leading-snug"
          >
            <Moon
              className="size-4 shrink-0 text-muted-foreground"
              strokeWidth={1.5}
            />
            {line}
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
