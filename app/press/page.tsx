import type { Metadata } from "next"
import { PressPage } from "@/components/press/page/PressPage"

export const metadata: Metadata = {
  alternates: { canonical: "/press" },
  title: "Press & Media",
  description:
    "Press resources for Xolace: what it is, the facts, the founders, and logos, app screens and photos ready to download.",
}

export default function Press() {
  return <PressPage />
}
