import type { ReactNode } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { NOTIFICATION_SCREEN } from "./beats"

const DIR = "/app-images/caught-early"
// Frame widths: 248px on phones, 328px on desktop
const SIZES = "(min-width: 1024px) 328px, 248px"

// A real app screen in both themes. The page's theme shows one; the other is display:none, so the browser never
// fetches it (lazy images outside the layout aren't loaded).
function ThemedImage({
  name,
  alt,
  width,
  height,
  className,
}: {
  name: string
  alt: string
  width: number
  height: number
  className?: string
}) {
  return (
    <>
      <Image
        src={`${DIR}/${name}-dark.jpg`}
        alt={alt}
        width={width}
        height={height}
        sizes={SIZES}
        className={cn("hidden h-auto w-full dark:block", className)}
      />
      <Image
        src={`${DIR}/${name}-light.jpg`}
        alt={alt}
        width={width}
        height={height}
        sizes={SIZES}
        className={cn("block h-auto w-full dark:hidden", className)}
      />
    </>
  )
}

// The top of a phone screen: rounded top corners, no device chrome, fading out at the bottom into the panel
export function ScreenFrame({
  name,
  alt,
  children,
}: {
  name: string
  alt: string
  children?: ReactNode
}) {
  return (
    <div className="relative w-62 shrink-0 overflow-hidden rounded-t-3xl border border-b-0 border-border mask-b-from-80% lg:w-82">
      <ThemedImage name={name} alt={alt} width={720} height={1186} />
      {children}
    </div>
  )
}

// Sunday's notification banner, laid over the screen it opens. The radius is in percent so the corners match the
// banner's own at every width.
export function NotificationBanner({ alt }: { alt: string }) {
  return (
    <div className="absolute inset-x-[3%] top-[7%] overflow-hidden rounded-[5%/25%]">
      <ThemedImage
        name={NOTIFICATION_SCREEN}
        alt={alt}
        width={900}
        height={180}
      />
    </div>
  )
}
