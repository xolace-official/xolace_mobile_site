import type { Metadata } from "next"
import { AboutPage } from "@/components/about/page/AboutPage"

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "Meet the people behind Xolace. We built the room we couldn't find: a place to name what you're feeling while it's still small.",
}

export default function About() {
  return <AboutPage />
}
