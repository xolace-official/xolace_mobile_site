import { Send } from "lucide-react"
import { ABOUT_CONTACTS } from "@/lib/about"
import { Body, CardHeading } from "@/components/shared/ledger"

// The two inboxes as whole-card mailto: links, on /about and /press
export function ContactCards() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
      {ABOUT_CONTACTS.map(({ email, text, action, icon: Icon }) => (
        <li key={email}>
          {/* The whole card is a mailto: link (the mail app opens with this address in "To"); the button at the bottom says so */}
          <a
            href={`mailto:${email}`}
            className="group flex h-full flex-col gap-4 rounded-2xl border border-border/60 bg-xo-surface-lowest p-6 transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none md:p-8"
          >
            <span className="flex items-start justify-between gap-4">
              <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon aria-hidden className="size-5" strokeWidth={1.5} />
              </span>
              {/* Pink at rest, not only on hover: phones have no hover, and it has to read as tappable */}
              <span className="flex size-11 items-center justify-center rounded-full bg-primary-strong text-primary-foreground transition-colors group-hover:bg-primary-strong/90">
                <Send
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </span>
            <CardHeading as="p" className="break-words">
              <span className="sr-only">{action}: </span>
              {email}
            </CardHeading>
            <Body>{text}</Body>
          </a>
        </li>
      ))}
    </ul>
  )
}
