"use client"

import { m as motion } from "motion/react"

const ease = [0.16, 1, 0.3, 1] as const

// The site's one entrance: content rises gently into place the first time it scrolls into view.
// Used by Section for every section header, so all pages reveal the same way.
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
