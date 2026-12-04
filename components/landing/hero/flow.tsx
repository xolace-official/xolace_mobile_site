"use client"

// The animation's own section, "Understood, then supported.": the visitor's words (a 22rem column; the 96px gap gives
// the beam into the Fire room to read as a line) beam across into the Fire and fan out to the day's four Kindlings from
// the shelf of five, centred as one row on desktop. The 39rem cap keeps the pipeline at the width it was designed at.
import { createRef, useRef, useState } from "react"
import { useInView } from "motion/react"
import { useMediaQuery } from "@/hooks/use-media-query"
import { Section } from "@/components/shared/ledger"
import { KINDLINGS } from "@/lib/kindlings"
import { Beam, useBeamPaths, type Edge } from "./beams"
import { PlusNote } from "./hero-copy"
import {
  FireNode,
  ForkNode,
  KindlingChip,
  KindlingNode,
  ShareLine,
} from "./pipeline-nodes"
import { scenarioFor } from "./scenarios"
import {
  HOLD_STAGE,
  SUPPORTS_STAGE,
  usePipelineLoop,
} from "./use-pipeline-loop"

// The section's anchor; the hero's "How it works" button scrolls here
export const FLOW_ID = "flow"

const shelfNames = new Intl.ListFormat("en", { type: "conjunction" }).format(
  KINDLINGS.map((k) => k.name)
)

export function Flow() {
  const containerRef = useRef<HTMLDivElement>(null)
  // The pipeline plays only while it's on screen: no timers or pulses running elsewhere on the page, and the first
  // pass starts when people actually reach it
  const inView = useInView(containerRef, { amount: 0.3 })
  const [started, setStarted] = useState(false)
  if (inView && !started) setStarted(true)
  const { stage, pass, still } = usePipelineLoop(inView)
  const scenario = scenarioFor(pass)
  const chosen = scenario.lit
  // Server renders the desktop row; phones re-measure into a column after hydration
  const axis = useMediaQuery("(min-width: 1024px)", true) ? "x" : "y"

  const shareRef = useRef<HTMLDivElement>(null)
  const fireRef = useRef<HTMLDivElement>(null)
  const forkRef = useRef<HTMLDivElement>(null)
  const noRef = useRef<HTMLDivElement>(null)
  const kindlingRef = useRef<HTMLDivElement>(null)
  const [chipRefs] = useState(() =>
    KINDLINGS.map(() => createRef<HTMLDivElement>())
  )

  const edges: Edge[] = [
    { id: "share", from: shareRef, to: fireRef, flushStart: true },
    { id: "fire", from: fireRef, to: forkRef },
    { id: "no", from: forkRef, to: noRef, cross: true },
    { id: "fork", from: forkRef, to: kindlingRef },
    ...KINDLINGS.map((k, i) => ({
      id: k.id,
      from: kindlingRef,
      to: chipRefs[i],
    })),
  ]
  const { paths, size } = useBeamPaths(containerRef, edges, axis)

  const hold = !still && stage === HOLD_STAGE
  const once = (at: number) => (!still && stage >= at ? `p${pass}` : null)

  // scroll-mt-16 keeps the section clear of the fixed 64px navbar when "How it works" scrolls here
  return (
    <Section
      id={FLOW_ID}
      title="Understood, then supported."
      description="Say it however it comes out. Xolace tells you what's underneath, then sets up a few small things for your day that fit how you feel."
      className="scroll-mt-16 overflow-hidden"
      // The home sections' 67rem container is this pipeline row (22rem + the 6rem gap + 39rem). On tablets the header
      // starts on the animation's 28rem (max-w-md) column instead
      width="landing"
      headerClassName="mx-auto w-full md:max-w-md lg:max-w-none"
    >
      <div
        ref={containerRef}
        className="relative grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-[22rem_minmax(0,39rem)] lg:justify-center lg:gap-24"
      >
        <svg
          aria-hidden
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${size.width} ${size.height}`}
          className="pointer-events-none absolute inset-0 overflow-visible"
        >
          <Beam
            d={paths.share}
            lit={stage >= 1}
            color="var(--primary)"
            pulseKey={once(1)}
            ambient={hold}
          />
          <Beam
            d={paths.fire}
            lit={stage >= 2}
            color="var(--primary)"
            pulseKey={once(2)}
            ambient={hold}
            pulseDelay={0.3}
          />
          <Beam
            d={paths.no}
            lit={false}
            color="var(--muted-foreground)"
            faint
          />
          <Beam
            d={paths.fork}
            lit={stage >= 3}
            color="var(--accent)"
            pulseKey={once(3)}
            ambient={hold}
            pulseDelay={0.6}
          />
          {KINDLINGS.map((k) => {
            const pick = chosen.includes(k.id)
            return (
              <Beam
                key={k.id}
                d={paths[k.id]}
                lit={pick && stage >= SUPPORTS_STAGE}
                color={k.color}
                pulseKey={pick ? once(SUPPORTS_STAGE) : null}
                pulseDelay={chosen.indexOf(k.id) * 0.12}
                ambient={hold && pick}
                faint={!pick}
              />
            )
          })}
        </svg>

        {/* On desktop the typed line sits at the right of its cell, right beside the Fire it beams into */}
        <div className="relative z-10 lg:flex lg:justify-end">
          <ShareLine
            ref={shareRef}
            // Remounts when the pipeline first comes into view, so the typing starts in front of the visitor
            key={`share-${pass}-${started}`}
            text={scenario.share}
            still={still}
          />
        </div>

        {/* The heading above explains the flow; this names what the hidden animation shows */}

        <p className="sr-only">
          The shelf of {KINDLINGS.length}: {shelfNames}. Kindling is part of
          Xolace Plus, one set a day.
        </p>

        <div aria-hidden className="relative z-10 flex flex-col items-center">
          <div className="flex w-full flex-col items-center gap-16 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
            <FireNode
              ref={fireRef}
              lit={stage >= 1}
              mirror={scenario.mirror}
              pass={pass}
            />
            <ForkNode ref={forkRef} noRef={noRef} lit={stage >= 2} />
            <KindlingNode ref={kindlingRef} lit={stage >= 3} />
            <div className="grid w-full max-w-sm grid-cols-5 gap-1 lg:flex lg:w-auto lg:flex-col lg:gap-4">
              {KINDLINGS.map((k, i) => (
                <KindlingChip
                  key={k.id}
                  ref={chipRefs[i]}
                  kindling={k}
                  lit={chosen.includes(k.id) && stage >= SUPPORTS_STAGE}
                  delay={Math.max(0, chosen.indexOf(k.id)) * 0.12 + 0.45}
                />
              ))}
            </div>
          </div>
          <PlusNote className="mt-12 text-center lg:mt-14 lg:self-end lg:text-right" />
        </div>
      </div>
    </Section>
  )
}
