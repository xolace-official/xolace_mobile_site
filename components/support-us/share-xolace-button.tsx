"use client"

import { useState } from "react"
import { Share2 } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { ledgerButton } from "@/components/shared/ledger"

export function ShareXolaceButton() {
  const [isSharing, setIsSharing] = useState(false)

  async function share() {
    if (isSharing) return
    setIsSharing(true)

    try {
      const shareData = {
        title: "Xolace",
        text: "A quiet place for the moments that do not have a name yet.",
        url: window.location.href,
      }

      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(shareData.url)
        toast.success("Xolace link copied")
      }
    } catch {
      // A cancelled native share is not an error worth showing to the visitor.
    } finally {
      setIsSharing(false)
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      disabled={isSharing}
      className={cn(
        ledgerButton.secondary,
        "px-5 py-2.5 font-medium disabled:opacity-50"
      )}
    >
      <Share2 aria-hidden className="size-4" />
      Share Xolace
    </button>
  )
}
