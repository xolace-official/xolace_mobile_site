"use client"

import { useRef } from "react"
import {
  m as motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react"
import { cn } from "@/lib/utils"

type ScrollWordsProps = {
  text: string
  // Words that light in pink instead of the text colour
  accent?: string[]
  className?: string
  as?: "p" | "h2" | "h3"
}

// A statement whose words light up one by one as it scrolls through the screen. Each word sits in the muted
// text colour (readable on its own) with a lit copy faded in over it, so nothing is ever below contrast.
// Under reduced motion every word is lit.
export function ScrollWords({
  text,
  accent = [],
  className,
  as: Tag = "p",
}: ScrollWordsProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 50%"],
  })
  const words = text.split(" ")

  return (
    <Tag ref={ref} className={cn(className, "text-muted-foreground")}>
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          word={word}
          index={i}
          total={words.length}
          progress={scrollYProgress}
          lit={reduce ?? false}
          accent={accent.includes(word.replace(/[.,:?!”“]/g, ""))}
        />
      ))}
    </Tag>
  )
}

function Word({
  word,
  index,
  total,
  progress,
  lit,
  accent,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
  lit: boolean
  accent: boolean
}) {
  const start = index / total
  const end = (index + 1) / total
  // A function, not a range: motion would hand a range to the browser's scroll timeline, which measures the page
  const opacity = useTransform(progress, (p) =>
    lit ? 1 : Math.min(1, Math.max(0, (p - start) / (end - start)))
  )
  return (
    <>
      <span className="relative inline-block">
        {word}
        <motion.span
          aria-hidden
          style={{ opacity }}
          className={cn(
            "absolute inset-0",
            accent ? "text-primary" : "text-foreground"
          )}
        >
          {word}
        </motion.span>
      </span>
      {index < total - 1 ? " " : ""}
    </>
  )
}
