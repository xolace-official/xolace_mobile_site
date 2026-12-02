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
    body: "Type it, or say it out loud and talk it through with haven, the AI in Xolace. It doesn't have to make sense yet. When you finish, it becomes your Mirror.",
    screen: "/app-images/start-anywhere.jpeg",
    alt: "Talk it through with haven: speak or type, with a choice of companion and voice, and a Start talking button",
  },
  {
    key: "named",
    title: "See it named.",
    body: "The Fire reads what you wrote, along with what it remembers from before, and sends back a Mirror: a few lines naming what's underneath. Not right? Tap Not quite or Say more and it looks again.",
    screen: "/app-images/see-it-named.jpeg",
    alt: "The Mirror answering \"I have been feeling soo off lately\" by naming what's underneath, with the options That's it, Say more and Not quite",
  },
  {
    key: "choose",
    title: "Decide what to do with it.",
    body: "Stay with it through a short exercise, read anonymous reflections from people who felt the same, or close the app. Sometimes naming it is enough.",
    screen: "/app-images/decide.jpeg",
    alt: "Where to from here? with three choices: Sit with this, You're not alone, and I just needed to say it",
  },
  {
    key: "support",
    title: "Get support for today.",
    body: "When a session shows you could use more, Kindling builds three or four supports for your day, from a breathing exercise to a trained volunteer to talk to, and tells you why each one is there.",
    screen: "/app-images/get-support.jpeg",
    alt: "Your kindling: a path of four supports for the day, something to read, to hear and to do away from here, with a line on why the first one might help",
  },
]

export const PLUS_NOTE = {
  title: "Xolace Plus",
  body: "Kindling is part of Xolace Plus. Saying it and seeing it named are free, and always will be.",
}
