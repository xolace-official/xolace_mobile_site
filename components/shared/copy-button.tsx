"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"
import { ledgerButton } from "@/components/shared/ledger"

type CopyButtonProps = {
  text: string
  // Read after the visible text by screen readers ("Copy the paragraph"); leave out when the visible text says it
  label?: string
  // The visible text before copying
  idleText?: string
}

// Copies the text and says so for two seconds; the live region tells screen readers too
export function CopyButton({
  text,
  label,
  idleText = "Copy",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(ledgerButton.secondary, "shrink-0 px-4 py-2 font-medium")}
    >
      {copied ? (
        <Check aria-hidden className="size-4 text-accent" />
      ) : (
        <Copy aria-hidden className="size-4" />
      )}
      <span aria-live="polite">{copied ? "Copied" : idleText}</span>
      {label && <span className="sr-only"> {label}</span>}
    </button>
  )
}
