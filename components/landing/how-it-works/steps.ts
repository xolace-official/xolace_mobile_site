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
    body: "Type a line, tap a few words for how it feels, or talk it through out loud with Ember, the companion in Xolace. It doesn't have to make sense yet. One line is enough.",
    screen: "/app-images/start-anywhere.jpeg",
    alt: "Talk it through: speak or type, with a choice of companion and voice, and a Start talking button",
  },
  {
    key: "named",
    title: "Find the words.",
    body: "A few lines come back naming what's underneath. Over time they draw on what you've shared before, so the thing that keeps coming back gets noticed. If a line misses, tap it and Xolace looks again.",
    screen: "/app-images/see-it-named.jpeg",
    alt: "The Mirror answering \"I have been feeling soo off lately\" by naming what's underneath, with the options That's it, Say more and Not quite",
  },
  {
    key: "choose",
    title: "Decide what to do with it.",
    body: "Breathe through it with a short exercise, read lines from people who felt the same, or just close the app. Sometimes saying it is enough.",
    screen: "/app-images/decide.jpeg",
    alt: "Where to from here? with three choices: Sit with this, You're not alone, and I just needed to say it",
  },
  {
    key: "support",
    title: "Get support for today.",
    body: "After a hard session, Kindling sets up three or four small things for your day: a breathing exercise, something to listen to, a volunteer listener to talk to, or a message to someone you trust. Each comes with a line on why it's there.",
    screen: "/app-images/get-support.jpeg",
    alt: "Your kindling: a path of four supports for the day, something to read, to hear and to do away from here, with a line on why the first one might help",
  },
]

export const PLUS_NOTE = {
  title: "Xolace Plus",
  body: "Putting what you feel into words is free, and always will be. Kindling is part of Xolace Plus.",
}
