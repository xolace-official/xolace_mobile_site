// Example passes for the hero pipeline, so each pass's words and its four lit Kindlings match.
// Illustrative copy, not real app output. Consecutive passes must light different sets.
// Keep each `share` under about 75 characters: it types at ~14ms a character and must finish inside the 1.1s
// before the first beam fires (STAGE_MS[0] in use-pipeline-loop.ts).
import type { KindlingId } from "@/lib/kindlings"

type Scenario = {
  share: string
  mirror: string
  lit: KindlingId[]
}

const SCENARIOS: Scenario[] = [
  {
    share:
      "I keep telling everyone I'm fine. I haven't slept properly in a week.",
    mirror:
      "It sounds like you're tired of holding everything together on your own.",
    lit: ["sit", "vessa", "lantern", "xolacers"],
  },
  {
    share:
      "Everyone at home thinks I'm coping. I'm not, and I can't tell them.",
    mirror:
      "There's a weight in keeping up a face for the people closest to you.",
    lit: ["bridge", "xolacers", "sit", "lantern"],
  },
  {
    share:
      "I did everything right this term, and nobody noticed. Not one person.",
    mirror:
      "Under the frustration, it sounds like you wanted someone to see the effort.",
    lit: ["lantern", "bridge", "vessa", "sit"],
  },
  {
    share:
      "Work, family, school. By the end of the day, there's nothing left for me.",
    mirror: "It sounds like you've been giving from an empty cup for a while.",
    lit: ["vessa", "sit", "xolacers", "bridge"],
  },
]

export const scenarioFor = (pass: number) =>
  SCENARIOS[(pass - 1) % SCENARIOS.length]
