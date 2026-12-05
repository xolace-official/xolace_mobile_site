import Image from "next/image"
import { Download } from "lucide-react"
import { cn } from "@/lib/utils"
import { PRESS_FILES, type PressFileGroup } from "@/lib/press"
import { Section, ledgerButton } from "@/components/shared/ledger"

// One row per file, like a press kit folder: logos first, then the app screens, then the founders
const ROWS = PRESS_FILES.flatMap(({ id, files }) =>
  files.map((file) => ({ ...file, kind: id }))
)

const thumbs: Record<PressFileGroup["id"], string> = {
  // No tile behind the logos: they sit on the page as they would in an article
  logo: "object-contain",
  screens: "rounded-xl object-cover object-top",
  founders: "mx-auto size-14 rounded-full object-cover md:size-16",
}

export function PressAssets() {
  return (
    <Section
      id="files"
      width="landing"
      className="scroll-mt-16"
      title="Logos, screens and photos."
      description="Free to use when you write about Xolace. Each file downloads as it is shown."
    >
      <ul className="border-t border-border">
        {ROWS.map((file) => (
          <li
            key={file.href}
            className="flex items-center gap-4 border-b border-border py-3 md:gap-6 md:py-4"
          >
            <div className="flex size-14 shrink-0 items-center md:h-16 md:w-28">
              <Image
                src={file.preview ?? file.href}
                alt=""
                width={224}
                height={128}
                sizes="112px"
                className={cn("h-full w-full", thumbs[file.kind])}
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="text-ui font-medium text-foreground">
                {file.label}
              </p>
              <p className="text-xs text-muted-foreground">{file.meta}</p>
            </div>
            {/* An icon button on phones (44px), labelled on desktop; either way it's visible at rest */}
            <a
              href={file.href}
              download
              aria-label={`Download ${file.label}`}
              className={cn(
                ledgerButton.secondary,
                "size-11 shrink-0 p-0 font-medium md:size-auto md:px-4 md:py-2"
              )}
            >
              <Download aria-hidden className="size-4" />
              <span aria-hidden className="hidden md:inline">
                Download
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
