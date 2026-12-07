// What Free and Xolace Plus include, in plain words. Checked against the app's code for 1.18 (2026-12-07), which
// differs from docs/xolace.md §11 in places. Talk and Pieces are paid in credits: say credits, never talk minutes.
export type PlanRow = {
  id: string
  name: string
  // What it does for you, for someone who has never opened the app.
  about: string
  // `null` means Plus only.
  free: string | null
  plus: string
}

export const planRows: PlanRow[] = [
  {
    id: "mirror",
    name: "Your mirror",
    about:
      "Say what's going on, and Xolace writes back what it hears underneath it.",
    free: "Reflect whenever you need to, within fair-use limits. If a mirror is off, ask again up to twice.",
    plus: "More room to reflect, plus extra mirror tones and voice.",
  },
  {
    id: "talk",
    name: "Talk it through",
    about:
      "Talk it out loud with Ember, your companion, and it becomes your mirror.",
    free: "Included, using your credits.",
    plus: "Included, using your credits.",
  },
  {
    id: "pieces",
    name: "Pieces",
    about:
      "Turn what you feel into a short piece of music, with your own words if you like.",
    free: "Included, using your credits.",
    plus: "Included, using your credits.",
  },
  {
    id: "credits",
    name: "Credits",
    // Amounts from the app's credits config; packs on top get their own section later
    about:
      "What talking it through and making music run on. You can buy more in the app.",
    free: "300 credits a month.",
    plus: "1,800 credits a month.",
  },
  {
    id: "check-ins",
    name: "Check-ins",
    about: "Xolace checks back on you after something heavy.",
    free: "After a heavy session.",
    plus: "Also when part of your life has been heavier than usual.",
  },
  {
    id: "kindling",
    name: "Kindling",
    about:
      "After a heavy session, a few small steps for your day, built from what you said.",
    free: "You'll see where your steps would appear, with an invitation to Plus.",
    plus: "Up to one set a day, three or four small steps, each with the reason it's there.",
  },
  {
    id: "bridge",
    name: "Trusted Bridge",
    about:
      "Help reaching out to someone you trust, when you don't know how to start.",
    // The free allowance exists in code but Bridge is only reached through Kindling (technical §9).
    free: null,
    plus: "Message drafts, when Kindling suggests one.",
  },
  {
    id: "vent",
    name: "Vent",
    about:
      "Say it out loud and let it go. Your voice isn't saved and no transcript is kept.",
    // Venting itself is unlimited; the daily cap is on Xolace's spoken reply
    free: "Vent as often as you need, with a few minutes of spoken replies a day.",
    plus: "More spoken replies a day.",
  },
  {
    id: "peers",
    name: "Peer reflections",
    about:
      "Read how others put the same feeling into words, so you know you're not the only one.",
    free: "Matched by theme.",
    plus: "Matched more closely to what you felt.",
  },
  {
    id: "audio",
    name: "Guided audio and music",
    about: "Guided tracks and music to sit with what you're carrying.",
    free: "Browse the library.",
    plus: "Every track, in full.",
  },
  {
    id: "lantern",
    name: "Lantern",
    about: "Short reads on what people carry, to help you understand your own.",
    free: "Read every entry, and hear a short preview.",
    plus: "Listen to every entry in full, with transcripts.",
  },
  {
    id: "xolacers",
    name: "Xolacers",
    about: "Talk to a real person: a trained volunteer peer listener.",
    free: "Up to three chats open at a time.",
    plus: "The same.",
  },
  {
    id: "letters",
    name: "Letters",
    about: "Send a kind, anonymous note to someone who could use one.",
    free: "Included.",
    plus: "Included.",
  },
  {
    id: "insights",
    name: "Insights",
    about: "See which part of life is getting heavier, before it stacks up.",
    free: "Your overall steadiness and how each part of life is doing.",
    plus: "The numbers behind each part, your usual, the weekly trend, and written insights.",
  },
  {
    id: "timeline",
    name: "Timeline",
    about: "Look back at past reflections and notice what keeps coming up.",
    free: "The last 30 days.",
    plus: "Everything, for as long as you keep it.",
  },
  {
    id: "quotes",
    name: "Quotes",
    about: "A line to carry with you.",
    free: "The daily quote.",
    plus: "A daily quote from your own words, quotes you save, and replies that shape tomorrow's.",
  },
  {
    id: "look",
    name: "Look and feel",
    about: "Make the app feel like yours.",
    free: "Core themes and avatars.",
    plus: "More themes, premium avatars and quote backgrounds.",
  },
]
