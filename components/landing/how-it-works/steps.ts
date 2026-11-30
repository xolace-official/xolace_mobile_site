// Every claim here is checked against docs/xolace.md §6–§9 and §11.
export type Step = {
  key: "say" | "named" | "choose" | "support"
  title: string
  body: string
  screen: string
  alt: string
}

export const STEPS: Step[] = [
  {
    key: "say",
    title: "Start anywhere.",
    body: "Type it, say it out loud, tap the words that feel close, or begin with a guided prompt or a body scan. It doesn't have to make sense yet.",
    screen: "/app-images/say-it.jpeg",
    alt: "The Xolace input asking what's sitting with you right now, with a long late-night entry and a Let it out button",
  },
  {
    key: "named",
    title: "See it named.",
    body: "The Fire reads what you wrote, along with what it remembers from before, and sends back a Mirror: a few lines naming what's underneath. Not right? Tap Not quite or Say more and it looks again.",
    screen: "/app-images/the-mirror.jpeg",
    alt: "The Mirror naming what's underneath that entry, with the options That's it, Say more and Not quite",
  },
  {
    key: "choose",
    title: "Decide what to do with it.",
    body: "Stay with it through a short exercise, read anonymous reflections from people who felt the same, or close the app. Sometimes naming it is enough.",
    screen: "/app-images/where-to-next.jpeg",
    alt: "Where to from here? with three choices: Sit with this, You're not alone, and I just needed to say it",
  },
  {
    key: "support",
    title: "Get support for today.",
    body: "When a session shows you could use more, Kindling builds three or four supports for your day, from a breathing exercise to a trained volunteer to talk to, and tells you why each one is there.",
    screen: "/app-images/kindling.jpeg",
    alt: "Your kindling: a path of four supports for the day, one already tended, with a line on why breathing for a minute might help",
  },
]

export const PLUS_NOTE = {
  title: "Xolace Plus",
  body: "Kindling is part of Xolace Plus. Saying it and seeing it named are free, and always will be.",
}
