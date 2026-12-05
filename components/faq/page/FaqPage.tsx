import { FaqBrowser } from "@/components/faq/faq-browser"
import { FaqContact } from "@/components/faq/faq-contact"
import { faqJsonLd } from "@/lib/faq-data"

export function FaqPage() {
  return (
    <main className="pt-16 md:pt-20">
      <script
        type="application/ld+json"
        // Escape "<" so answer text can never close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd()).replace(/</g, "\u003c"),
        }}
      />
      <FaqBrowser />
      <FaqContact />
    </main>
  )
}
