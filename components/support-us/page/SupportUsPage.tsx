"use client"

import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { m as motion } from "motion/react"
import { SUPPORT_WAYS } from "@/lib/support-ways"
import { ShareXolaceButton } from "@/components/support-us/share-xolace-button"
import { SupportContactDialog } from "@/components/support-us/support-contact-dialog"
import { SCENES, SceneImage } from "@/components/shared/scene-image"
import { Button } from "@/components/ui/button"

export function SupportUsPage() {
  return (
    <main className="overflow-clip pt-16 md:pt-20">
      {/* The shelter scene, drawn for the dark palette, so the hero is `.dark` in both themes. It runs up under the
          navbar and its bottom edge fades into the page. Desktop: the scene fills the hero behind the words, shaded on the
          left. Phones: the scene is a band above the words. */}
      <section className="dark section-spacing relative -mt-16 overflow-hidden bg-background mask-b-from-[calc(100%-3rem)] text-foreground md:-mt-20 lg:flex lg:min-h-[44rem] lg:flex-col lg:justify-center">
        <div
          aria-hidden
          className="pointer-events-none relative -mx-4 -mt-16 aspect-[4/3] mask-b-from-60% md:-mt-24 md:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[15%] lg:m-0 lg:aspect-auto lg:mask-none"
        >
          <SceneImage scene={SCENES.shelter} className="object-[65%_50%]" />
          <div className="absolute inset-0 hidden bg-linear-to-r from-background from-5% via-background/70 via-30% to-transparent to-60% lg:block" />
        </div>

        <div className="section-container relative z-10 lg:mt-20">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="section-label"
            >
              For the ones who see it
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 max-w-2xl font-serif text-5xl leading-[1.06] font-semibold text-balance md:text-6xl lg:text-7xl"
            >
              Keep the fire going.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground"
            >
              You do not have to subscribe to Xolace Plus to believe in what we
              are building. Some people help by being here, sharing the idea, or
              helping us take the next step.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.35,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <Button
                size="lg"
                className="rounded-full px-6"
                onClick={() =>
                  document
                    .getElementById("ways-to-help")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Find your way in <ArrowRight className="size-4" />
              </Button>
              <span className="text-sm text-muted-foreground/50">
                No Plus plan required.
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-border/20 bg-background">
        <div className="section-container grid divide-y divide-border/20 md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            ["01", "Free to begin", "The Mirror is free, and always will be."],
            [
              "02",
              "Built with care",
              "A calmer place for the moments in between.",
            ],
            [
              "03",
              "Still growing",
              "Every thoughtful supporter helps us go further.",
            ],
          ].map(([number, title, text]) => (
            <div
              key={number}
              className="flex gap-5 py-7 first:pt-0 last:pb-0 md:flex-col md:px-8 md:py-8 md:first:pt-8 md:first:pl-0 md:last:pr-0 md:last:pb-8"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-primary/60">
                {number}
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="ways-to-help"
        className="section-spacing relative scroll-mt-20 bg-xo-surface-lowest"
      >
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="section-label">Ways to help</p>
              <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-tight md:text-6xl">
                Every kind of support gives it another day.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              There is no single right way to stand behind an idea. Choose what
              feels natural to you.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {SUPPORT_WAYS.map(
              ({ number, icon: Icon, title, text, action }, index) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-2xl border border-border/50 bg-background p-6 transition-colors duration-500 hover:border-primary/30 md:p-7"
                >
                  <div className="relative z-10 flex items-start justify-between gap-5">
                    <div className="flex size-11 items-center justify-center rounded-full border border-primary/20 bg-primary/[0.06] text-primary">
                      <Icon className="size-5" strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground/30">
                      {number}
                    </span>
                  </div>
                  <div className="relative z-10 mt-12">
                    <h3 className="font-serif text-2xl md:text-3xl">{title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                      {text}
                    </p>
                    {action === "manifesto" && (
                      <Link
                        href="/manifesto"
                        className="mt-7 flex size-9 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                        aria-label="Read the Xolace manifesto"
                      >
                        <ArrowUpRight className="size-4" />
                      </Link>
                    )}
                    {action === "share" && <ShareXolaceButton />}
                    {action === "email" && <SupportContactDialog compact />}
                  </div>
                  <div
                    aria-hidden
                    className="absolute -right-16 -bottom-20 size-56 rounded-full bg-primary/[0.04] blur-3xl transition-colors duration-500 group-hover:bg-primary/[0.09]"
                  />
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="section-container">
          <div className="relative overflow-hidden rounded-[2rem] bg-foreground px-6 py-12 text-background md:px-12 md:py-16">
            <div
              aria-hidden
              className="absolute -top-32 -right-20 size-96 rounded-full bg-primary/20 blur-[100px]"
            />
            <div className="relative z-10 flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[10px] tracking-[0.22em] text-background/45 uppercase">
                  Come closer
                </p>
                <h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
                  Want to help us build what comes next?
                </h2>
                <p className="mt-5 max-w-lg leading-relaxed text-background/60">
                  We are still early. The people who care enough to reach out
                  will help shape what Xolace becomes.
                </p>
              </div>
              <SupportContactDialog />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
