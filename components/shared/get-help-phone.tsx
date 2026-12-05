import Image from "next/image"
import { Iphone } from "@/components/ui/iphone"
import { GET_HELP_SCREEN } from "@/lib/safety"
import { cn } from "@/lib/utils"

// The app's Get help now page in the site's phone frame: on /safety (beside the crisis flow) and /pricing (crisis is never behind Plus)
export function GetHelpPhone({ className }: { className?: string }) {
  return (
    <div className={cn("mx-auto w-52 lg:w-68", className)}>
      <Iphone>
        <Image
          src={GET_HELP_SCREEN.src}
          alt={GET_HELP_SCREEN.alt}
          width={591}
          height={1280}
          sizes="(min-width: 1024px) 245px, 188px"
          className="size-full object-cover object-top"
        />
      </Iphone>
    </div>
  )
}
