"use client"

import { m as motion } from "motion/react"
import { ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { GetAppLink } from "@/components/shared/get-app-link"
import { DisplayHeading, Lead, ledgerButton } from "@/components/shared/ledger"
import { ProductHuntBadge } from "@/components/shared/product-hunt-badge"
import { ProductHuntNote } from "@/components/landing/hero/product-hunt-note"
import { useProductHunt } from "@/hooks/use-product-hunt"

const ease = [0.16, 1, 0.3, 1] as const

// The hero's main focus: centred above the animation on every screen size, so phones and desktop read the same way.
// The headline's last words fade back like a thought trailing off; one pink action leads, with a neutral secondary
// beside it. The official store badges live in the download section further down.
export function HeroCopy({ flowId }: { flowId: string }) {
  const productHunt = useProductHunt()

  // A smooth scroll to the animation; the plain #hash link still works before hydration or without JavaScript
  const toFlow = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(flowId)
    if (!target) return
    e.preventDefault()
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    target.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    })
    history.replaceState(null, "", `#${flowId}`)
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center text-center lg:max-w-4xl">
      <ProductHuntNote />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease }}
      >
        {/* Home-only hero size, always above the section titles: 40px phones, 56px tablet, 72px desktop; 36px below
            360px (old iPhone SE-size screens) so it never wraps past three lines */}
        <DisplayHeading className="max-[359px]:text-[2.25rem] lg:text-[4.5rem]">
          For the moments that don&apos;t have{" "}
          <span className="text-muted-foreground">a name yet.</span>
        </DisplayHeading>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease }}
        className="mt-8"
      >
        <Lead className="mx-auto max-w-2xl lg:text-2xl">
          Say what you&apos;re feeling. Xolace helps you see what&apos;s
          underneath it, then finds support that fits the moment.
        </Lead>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.42, ease }}
        className="mt-10 flex w-full flex-col items-center"
      >
        {/* Two equal columns from sm, so both buttons take the wider one's width */}
        <div className="grid w-full gap-3 sm:w-auto sm:grid-cols-2">
          <GetAppLink
            className={cn(
              ledgerButton.primary,
              // The transparent border matches the secondary's 1px border, so both buttons are the same height
              "w-full border border-transparent font-medium sm:w-auto sm:px-8"
            )}
          />
          {/* Breathes a soft rose halo and its arrow drifts down: an invitation to scroll, calm rather than bouncy */}
          <a
            href={`#${flowId}`}
            onClick={toFlow}
            className={cn(
              ledgerButton.secondary,
              "animate-breathe w-full font-medium sm:w-auto sm:px-8"
            )}
          >
            How it works
            <ArrowDown aria-hidden className="animate-nudge-down size-4" />
          </a>
        </div>
        {productHunt.show && (
          <ProductHuntBadge placement="hero" className="mt-5" />
        )}
      </motion.div>
    </div>
  )
}

export function PlusNote({ className }: { className?: string }) {
  return (
    <p className={cn("text-xs text-muted-foreground", className)}>
      Kindling is part of{" "}
      <span className="font-medium text-foreground">Xolace Plus</span> · one set
      a day
    </p>
  )
}
