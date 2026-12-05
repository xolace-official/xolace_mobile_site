import type { ReactNode } from "react"
import Image from "next/image"
import { Iphone } from "@/components/ui/iphone"
import { cn } from "@/lib/utils"
import { NOTIFICATION_SCREEN } from "./beats"

const DIR = "/app-images/caught-early"
// The screen inside the frame: 90% of the frame's 208px on phones and 272px on desktop
const SIZES = "(min-width: 1024px) 245px, 188px"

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

// A full app screen (1206 × 2622 captures, scaled to 720 wide) inside the site's iPhone frame. Children are laid
// over the screen, positioned in percent of it. The frame's SVG sits above the screen, so it must not take taps.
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
    // The same size as the phone in "A few minutes, most days." (how-it-works: max-w-52, a 17rem column from lg)
    <div className="w-52 shrink-0 lg:w-68">
      <Iphone className="[&>svg]:pointer-events-none">
        <ThemedImage
          name={name}
          alt={alt}
          width={720}
          height={1565}
          className="h-full object-cover object-top"
        />
        {children}
      </Iphone>
    </div>
  )
}

// Sunday's notification banner, laid over the screen it opens. The radius is in percent so the corners match the
// banner's own at every width.
export function NotificationBanner({ alt }: { alt: string }) {
  return (
    <div className="absolute inset-x-[2.5%] top-[6.7%] overflow-hidden rounded-[5%/25%]">
      <ThemedImage
        name={NOTIFICATION_SCREEN}
        alt={alt}
        width={900}
        height={180}
      />
    </div>
  )
}
