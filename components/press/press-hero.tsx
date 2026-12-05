import Image from "next/image"
import { ArrowDown, Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import { PRESS_EMAIL, PRESS_FILES } from "@/lib/press"
import { Iphone } from "@/components/ui/iphone"
import {
  DisplayHeading,
  HeroGlow,
  Lead,
  Section,
  ledgerButton,
} from "@/components/shared/ledger"

const SCREENS = PRESS_FILES.find((g) => g.id === "screens")!.files
// The middle phone stands tall; the two beside it tilt out and sit lower
const FAN = [
  { file: SCREENS[1], className: "mt-8 w-28 -rotate-6 md:mt-12 md:w-48" },
  { file: SCREENS[0], className: "w-32 md:w-56" },
  { file: SCREENS[2], className: "mt-8 w-28 rotate-6 md:mt-12 md:w-48" },
]

// Centred like every page hero; the h1 and its line render at once. Under the buttons, three real app screens fan
// out and fade into the page, so the first thing a journalist sees is the product.
export function PressHero() {
  return (
    <Section
      width="landing"
      className="overflow-hidden"
      backdrop={
        <div aria-hidden className="absolute inset-0 mask-b-from-40%">
          <HeroGlow />
        </div>
      }
    >
      <div className="flex flex-col items-center text-center">
        <DisplayHeading className="max-w-3xl">
          Writing about Xolace?
        </DisplayHeading>
        <Lead className="mt-8 max-w-2xl">
          What Xolace is, the facts, the people and the files, ready to use.
        </Lead>
        <div className="mt-10 grid w-full gap-3 sm:w-auto sm:grid-cols-2">
          <a
            href={`mailto:${PRESS_EMAIL}`}
            className={cn(
              ledgerButton.primary,
              "border border-transparent font-medium sm:px-8"
            )}
          >
            <Mail aria-hidden className="size-4" />
            Email the press team
          </a>
          <a
            href="#files"
            className={cn(ledgerButton.secondary, "font-medium sm:px-8")}
          >
            Get the files
            <ArrowDown aria-hidden className="size-4" />
          </a>
        </div>
      </div>

      <div
        aria-hidden
        className="mt-12 flex h-56 justify-center gap-4 overflow-hidden mask-b-from-50% md:mt-16 md:h-80 md:gap-7"
      >
        {FAN.map(({ file, className }) => (
          <div key={file.href} className={cn("shrink-0", className)}>
            <Iphone>
              <Image
                src={file.href}
                alt=""
                width={720}
                height={1565}
                sizes="(min-width: 768px) 224px, 128px"
                className="size-full object-cover object-top"
              />
            </Iphone>
          </div>
        ))}
      </div>
    </Section>
  )
}
