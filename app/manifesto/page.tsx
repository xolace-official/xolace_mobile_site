import type { Metadata } from "next"
import { ManifestoPageV2 } from "@/components/manifesto/page/ManifestoPageV2"

export const metadata: Metadata = {
  alternates: { canonical: "/manifesto" },
  title: "Manifesto",
  description:
    "Why Xolace exists: most of what we carry never gets a name, so it stacks. Xolace helps you catch it early and reach people when you need them.",
}

export default function Manifesto() {
  return <ManifestoPageV2 />
}
