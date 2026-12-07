import type { Metadata } from "next"
import { FaqPage } from "@/components/faq/page/FaqPage"

export const metadata: Metadata = {
  alternates: { canonical: "/faq" },
  title: "FAQ",
  description:
    "Short, honest answers about Xolace: how it helps you catch what's building, what's free, what happens to what you share, and how it keeps you safe.",
}

export default function Faq() {
  return <FaqPage />
}
