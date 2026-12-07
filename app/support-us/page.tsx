import type { Metadata } from "next"
import { SupportUsPage } from "@/components/support-us/page/SupportUsPage"

export const metadata: Metadata = {
  alternates: { canonical: "/support-us" },
  title: "Support Xolace",
  description:
    "Help more people name what they're feeling while it's still small. Share Xolace, cheer it on, or help it reach further. You don't need Plus.",
}

export default function SupportUs() {
  return <SupportUsPage />
}
