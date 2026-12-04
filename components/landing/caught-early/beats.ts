// One example week, Monday to Sunday. Every beat is something the app does today (check-ins after heavy sessions,
// steadiness against your usual, gentle return), told as a story rather than a feature list. The screens are real
// captures from the app on a test account (public/app-images/caught-early/, a dark and a light copy of each).
export type BeatKey = "say" | "check" | "building" | "light"

export type Beat = {
  key: BeatKey
  // Index into WEEK_DAYS
  day: number
  when: string
  title: string
  body: string
  // File stem under /app-images/caught-early/, with -dark.jpg and -light.jpg beside it
  screen: string
  alt: string
}

export const WEEK_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const

export const BEATS: Beat[] = [
  {
    key: "say",
    day: 0,
    when: "Monday · 11:00 PM",
    title: "You say it.",
    body: "One line about a heavy day. Xolace names what's underneath and keeps it with what you've shared before.",
    screen: "say",
    // The light and dark captures got different reflections, so this describes the reflection rather than quoting it
    alt: "The Mirror in Xolace at 11 PM. The words “Chest tight. Don't know why. Not ‘therapy bad’, just heavy.” come back as a reflection naming a tight, heavy feeling in the chest that isn't tied to anything yet, and a gentle question.",
  },
  {
    key: "check",
    day: 1,
    when: "Tuesday · 9:00 PM",
    title: "It checks back.",
    body: "A heavy night gets a check-in the next day. One tap tells Xolace how it's sitting now.",
    screen: "check-in",
    alt: "A check-in from Xolace: “A little while ago you let something out here. How's it sitting now?” with four answers: Feeling lighter, Still sitting with it, Got heavier, I worked through it.",
  },
  {
    key: "building",
    day: 3,
    when: "Thursday",
    title: "It sees what's building.",
    body: "When part of life has been heavier than your usual, Xolace shows you, and since when.",
    screen: "steadiness",
    alt: "The Steadiness screen in Xolace: “Work & Studies has been heavier lately than your usual. See the pattern.”",
  },
  {
    key: "light",
    day: 6,
    when: "Sunday",
    title: "It leaves the light on.",
    body: "Gone quiet for a few days? A gentle note, never a pile of reminders. Come back whenever.",
    screen: "return",
    alt: "A notification from Xolace: “You don't have to have it figured out to come back.”",
  },
]

// The check-in's answered state, shown after the visitor taps "Still sitting with it" on Tuesday's screen
export const CHECK_IN_ANSWERED = {
  screen: "check-in-answered",
  alt: "After choosing “Still sitting with it”: “That's okay. Some things take longer to set down.”, with Music, Support audio and Lantern offered beside it.",
}

// Sunday's notification, laid over the screen it opens
export const NOTIFICATION_SCREEN = "notification"

export const CAUGHT_EARLY = {
  // Two tones at one size: the first sentence in the text colour, the second muted
  title: "Caught early.",
  titleRest: "Most of what weighs on us builds quietly.",
  description:
    "Xolace remembers what you've shared, notices when part of life is heavier than your usual, and checks back after the hard days.",
  note: "Real screens from the app. The entries are examples.",
}
