import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Registers the custom font sizes from globals.css; otherwise tailwind-merge reads `text-ui` as a colour and drops it next to `text-primary`
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ["ui", "ui-sm"] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
