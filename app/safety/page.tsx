import type { Metadata } from "next"
import { SafetyPage } from "@/components/safety/page/SafetyPage"

export const metadata: Metadata = {
  alternates: { canonical: "/safety" },
  title: "Safety",
  description:
    "What keeps you safe on Xolace: every message checked before a reply, help first at a crisis, vetted peer listeners, and an honest list of what isn't built yet.",
}

export default function Safety() {
  return <SafetyPage />
}
