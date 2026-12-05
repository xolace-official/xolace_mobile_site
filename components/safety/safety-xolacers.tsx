import { HeartHandshake, Users } from "lucide-react"
import { SafetyBackdrop } from "./safety-backdrop"
import { getTopic } from "@/lib/safety"
import { Reveal } from "@/components/shared/reveal"
import { Body, Section } from "@/components/shared/ledger"
import { XolacerPath } from "./xolacer-path"

const topic = getTopic("xolacers")
const CHAT = topic.claims.filter((c) => c.group === "chat")

const columnLabel = "text-ui font-medium text-muted-foreground"

export function SafetyXolacers() {
  return (
    <Section
      id="xolacers"
      width="landing"
      className="scroll-mt-16 overflow-hidden"
      backdrop={<SafetyBackdrop icon={HeartHandshake} />}
      title="The people you can talk to."
      description={topic.lead}
    >
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-8">
          <p className={columnLabel}>Before someone gets the role</p>
          <XolacerPath />
        </div>
        <div className="flex flex-col gap-8">
          <p className={columnLabel}>In every chat</p>
          <Reveal>
            <ChatPicture />
          </Reveal>
          <ul className="border-t border-border">
            {CHAT.map(({ id, icon: Icon, text }) => (
              <li key={id} className="flex gap-3 border-b border-border py-4">
                {Icon && (
                  <Icon
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-primary"
                    strokeWidth={1.5}
                  />
                )}
                <Body className="text-foreground">{text}</Body>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

// A chat with the protections tagged under it. The tags repeat the list below, so the picture is hidden from screen readers
function ChatPicture() {
  return (
    <figure className="flex flex-col gap-3">
      <div
        aria-hidden
        className="flex flex-col gap-2.5 rounded-2xl border border-border/60 bg-xo-surface-lowest p-6"
      >
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <Users className="size-3.5" strokeWidth={1.5} />
          Xolacer chat
        </span>
        <span className="mt-2 max-w-[80%] self-start rounded-2xl rounded-bl-md bg-secondary px-4 py-2.5 text-ui-sm text-foreground">
          Rough week. Thanks for listening.
        </span>
        <span className="max-w-[80%] self-end rounded-2xl rounded-br-md bg-primary/10 px-4 py-2.5 text-ui-sm text-foreground">
          I&rsquo;m here. Take your time.
        </span>
        <span className="mt-3 flex flex-wrap gap-1.5">
          {CHAT.map(({ id, label, icon: Icon }) => (
            <span
              key={id}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground"
            >
              {Icon && <Icon className="size-3" strokeWidth={1.5} />}
              {label}
            </span>
          ))}
        </span>
      </div>
      <figcaption className="text-xs text-muted-foreground">
        An example chat.
      </figcaption>
    </figure>
  )
}
