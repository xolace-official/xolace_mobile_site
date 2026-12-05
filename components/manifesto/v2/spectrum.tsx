"use client"

import { m as motion } from "motion/react"

// "Everything is fine" ←→ "I need help", with a light that settles in the middle: where most people live
export function Spectrum() {
  return (
    <figure className="w-full">
      <div className="relative pt-9">
        <motion.span
          className="absolute top-0 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap text-primary"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px 0px" }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          Most people live here
        </motion.span>
        <div className="relative h-2.5 rounded-full bg-gradient-to-r from-secondary via-primary/50 to-secondary">
          <motion.span
            aria-hidden
            className="absolute top-1/2 size-5 -translate-1/2 rounded-full bg-primary shadow-[0_0_24px_var(--primary)] ring-6 ring-primary/15"
            initial={{ left: "0%" }}
            whileInView={{ left: "50%" }}
            viewport={{ once: true, margin: "-60px 0px" }}
            transition={{ duration: 1.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>
      <figcaption className="mt-3 flex justify-between gap-4 text-xs text-muted-foreground">
        <span>&ldquo;Everything is fine&rdquo;</span>
        <span>&ldquo;I need help&rdquo;</span>
      </figcaption>
    </figure>
  )
}
