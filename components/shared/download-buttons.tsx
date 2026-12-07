import Image from "next/image"
import { cn } from "@/lib/utils"
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/links"

type DownloadButtonsProps = {
  className?: string
  align?: "start" | "center"
  // "sm" is for the phone's bottom bar, where the badges must not eat the screen
  size?: "default" | "sm"
  // A gift page passes a Play link carrying its install referrer
  playStoreUrl?: string
}

// unoptimized: the badges are small PNGs, and the optimiser's AVIF step has hung on them, leaving blank badges
export function DownloadButtons({
  className,
  align = "center",
  size = "default",
  playStoreUrl = PLAY_STORE_URL,
}: DownloadButtonsProps) {
  const badge = size === "sm" ? "h-10" : "h-11"
  return (
    <div
      className={cn(
        "flex flex-wrap items-center",
        size === "sm" ? "gap-3" : "gap-4",
        align === "center" ? "justify-center" : "justify-start",
        className
      )}
    >
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download Xolace on the App Store"
        className="transition-all duration-300 hover:scale-105 hover:opacity-90 active:scale-95"
      >
        <Image
          src="/images/app-store-mobile.png"
          alt="Download on the App Store"
          width={160}
          height={53}
          unoptimized
          className={cn(badge, "w-auto dark:hidden")}
        />
        <Image
          src="/images/app-store-mobile-dark.png"
          alt="Download on the App Store"
          width={160}
          height={53}
          unoptimized
          className={cn(badge, "hidden w-auto dark:block")}
        />
      </a>

      <a
        href={playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get Xolace on Google Play"
        className="transition-all duration-300 hover:scale-105 hover:opacity-90 active:scale-95"
      >
        <Image
          src="/images/play-store-light.png"
          alt="Get it on Google Play"
          width={160}
          height={53}
          unoptimized
          className={cn(badge, "w-auto dark:hidden")}
        />
        <Image
          src="/images/play-store-dark.png"
          alt="Get it on Google Play"
          width={160}
          height={53}
          unoptimized
          className={cn(badge, "hidden w-auto dark:block")}
        />
      </a>
    </div>
  )
}
