import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/links"
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site"
import { SOCIAL_URLS } from "@/lib/socials"

// The home page's schema.org graph: who makes Xolace, the site, and the app itself, so search engines can show it
// as an app from a real organisation. Only facts the site already states: no rating (too few reviews to show one),
// no prices beyond "free to download".
export function homeJsonLd() {
  const org = `${SITE_URL}/#organization`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: "Xolace",
        legalName: "XOLACEINC LTD",
        url: SITE_URL,
        logo: `${SITE_URL}/logo/main-logo.png`,
        email: "hello@xolaceinc.com",
        sameAs: Object.values(SOCIAL_URLS),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Xolace",
        url: SITE_URL,
        publisher: { "@id": org },
      },
      {
        "@type": "MobileApplication",
        "@id": `${SITE_URL}/#app`,
        name: "Xolace",
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        operatingSystem: "iOS, Android",
        applicationCategory: "HealthApplication",
        publisher: { "@id": org },
        sameAs: [APP_STORE_URL, PLAY_STORE_URL],
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  }
}
