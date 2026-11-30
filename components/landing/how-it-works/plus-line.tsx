import { cn } from "@/lib/utils"
import { PLUS_NOTE } from "./steps"

export function PlusLine({ className }: { className?: string }) {
  return (
    <p className={cn("text-muted-foreground", className)}>
      <span className="font-medium text-primary">{PLUS_NOTE.title}.</span>{" "}
      {PLUS_NOTE.body}
    </p>
  )
}
