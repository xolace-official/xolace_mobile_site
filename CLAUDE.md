# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Read this file first. Always.

Before writing a single line of code, read this entire file. Then read the relevant component files. Then act.

This file is a living document. When a new pattern is established, a fix is made that should apply everywhere, or a new tool/rule is confirmed, **update this file immediately** — in the same session, before moving on. Future agents and developers rely on it for consistency.

---

## Engineering Standards

Operate as a senior software engineer on a product that people use at emotionally vulnerable moments. That context shapes every decision.

- **No repetition.** Before creating a component, check if one exists. Before writing a utility, check `lib/utils.ts`. Before writing copy, check `reference/`.
- **Break things into components.** Never put too much logic or markup in a single file. Extract sub-components, keep files focused and readable. If a section has a form, the form is a separate file (see `waitlist-form.tsx` + `waitlist-cta.tsx` as the pattern).
- **Make components typed and dynamic.** Props are typed. Data lives in arrays or objects outside JSX. No hardcoded repetition inside markup.
- **Colors come from `app/globals.css` only.** No hardcoded hex, rgb, or oklch values in component files. Use CSS custom properties (`var(--primary)`, `var(--accent)`) or their Tailwind equivalents (`text-primary`, `bg-accent`, `bg-xo-surface-lowest`). The design token system is the source of truth.
- **Ask before improving.** If you see something worth refactoring, improving, or cleaning up that is outside the task scope — flag it and ask for permission. Do not act unilaterally.
- **Finish what you touch.** Inside the part you changed, fix what's broken or off in the same pass (an error it shows, type or spacing off the Design Standards, text that fades in as the page's largest paint, low-contrast text) instead of only flagging it. Asking first is for things outside that part.
- **Ask before installing packages.** If a task requires a package not already in `package.json`, pause and ask before installing it. Never install silently.

---

## Package Manager — `bun` only

This project uses **bun**. Never use `npm`, `npx`, or `yarn`.

```bash
bun run dev          # Start dev server (Turbopack)
bun run build        # Production build
bun run lint         # ESLint
bun run format       # Prettier — formats all .ts/.tsx
bun run typecheck    # TypeScript check (no emit)
bun run test         # Unit tests for lib/ (bun:test; *.test.ts are excluded from tsc)
```

`lib/site-copy.test.ts` sweeps the whole site (`app/`, `components/`, `lib/`, `public/llms.txt`), live and dead files alike, for retired and banned wording: Echo, Glimpses, "X brain", "clinically reviewed", "built and reviewed by us", "no sign-up", session-length numbers ("3 minutes"; say "a few minutes, most days"), and "the AI chooses/picks" (it routes or builds). If it fails, fix the copy; don't loosen the pattern.

Adding shadcn/ui components:
```bash
bunx shadcn@latest add <component>
```

After adding, check `package.json` and the new files: shadcn has resolved `cn` to an unrelated npm package called `cn` (added as a dependency, imported as `from "cn"`). Revert that and import `cn` from `@/lib/utils`.

---

## Installed Packages — Know What You Have

Before reaching for a new package, check this list. Everything needed is likely already here.

| Package | Purpose |
|---------|---------|
| `next` 16 | Framework (App Router) |
| `react` 19 | UI library |
| `motion` (`motion/react`) | Animations — use this for all transitions and scroll-driven effects |
| `lucide-react` | **Icon library — use this for all icons.** Never paste raw SVGs or copy icons from external sources |
| `tailwindcss` v4 | Styling |
| `shadcn` | Component primitives — add via `bunx shadcn@latest add <name>` |
| `radix-ui` | Headless primitives (underpins shadcn) |
| `class-variance-authority` | Variant-based className logic |
| `clsx` + `tailwind-merge` | Combined via `cn()` in `lib/utils.ts` |
| `next-themes` | Dark/light theme — `ThemeProvider` in `components/theme-provider.tsx` |
| `lenis` | Smooth scroll — wrapped in `components/shared/smooth-scroll.tsx` |
| `@supabase/ssr` + `@supabase/supabase-js` | Backend — browser client via `utils/supabase/client.ts` |
| `coolshapes-react` | Decorative abstract shapes (used in error states) |
| `tw-animate-css` | Additional Tailwind animation utilities |

**Brand/social icons** (TikTok, Instagram, LinkedIn, WhatsApp) are not in lucide-react. Those live in `components/socials/` as custom SVG components — that's the correct exception. Do not create new custom SVG components for icons that exist in lucide-react.

---

## Icons

Use `lucide-react` for all icons. Import named exports:

```tsx
import { Check, Lock, ArrowRight } from "lucide-react"
```

Do not:
- Paste inline SVGs
- Copy icons from Heroicons, Phosphor, or any other source
- Create custom SVG icon components for icons available in lucide-react

---

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY
XOLACE_CONVEX_SITE_URL   # server-only; the app's Convex HTTP site, read by /lantern/[slug] and /gift/[code]
GIFT_LOOKUP_SECRET       # server-only; the bearer the app's backend expects on POST /gifts/lookup (the same value as its Convex env)
```

The committed `.env` points at a local Supabase instance. Override with production values via Vercel. Phase 2 will add `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`, and — when the mini-Mirror API is built — `ANTHROPIC_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.

---

## What Xolace Is

Xolace is **emotional processing infrastructure** — not a chatbot, not a therapy app, not a social network. It occupies the gap between "everything is fine" (social performance) and "I need therapy" (clinical intervention).

The product has three paths:
- **Mirror** — AI reflects the user's emotion back with precision. 1–3 sentences. Target moment: *"Yes. That's exactly what I'm feeling."*
- **Vent** — Ephemeral voice release. An affirming presence listens without advising. When done: *"Gone."* Nothing stored.
- **Glimpses** — Short videos of real people describing a similar emotion. Human recognition, not advice.

The website's job: move someone from "I feel seen by this" → "I trust them" → "I'm downloading this."

---

## Design Language

Every design decision should feel like it belongs in the same room as the app: **dark, warm, still**. Not bouncy, not corporate wellness.

- **Primary** — deep rose/pink (`--primary`). Anything carrying small text uses **`--primary-strong`** (`oklch(0.55 0.25 345)`): pink button fills with white text (`bg-primary-strong`; `ledgerButton.primary` and the shadcn `Button` default already do), and pink text in light mode (a global rule in `globals.css` maps `text-primary` to it when not `.dark`). The bright pink fails 4.5:1 in both uses (3.45:1 under white, 3.3:1 as light-mode text); keep it for glows, icons, tints, gradient display text and pink text in dark mode, where it passes
- **Accent** — warm teal-green (`--accent`)
- **Dark background** — deep indigo (`oklch(0.145 0.04 281)` in dark, hue 285)
- **Surface hierarchy** — `--xo-surface-lowest` → `--xo-surface-low` → `--xo-surface-bright` → `--xo-outline-variant`
- **One typeface: DM Sans** (`font-sans`, loaded in `app/layout.tsx`). `font-serif` is mapped to DM Sans in `globals.css`, so it changes nothing; don't add it to new code. **Geist Mono** (`font-mono`) is for small labels only. Do not add another font without asking.
- **Minimal motion** — fades and breath animations only. Nothing bouncy except the download/celebration moment.
- **Global utility classes** (defined in `globals.css`): `.cta-gradient`, `.animate-breathe` and `.animate-nudge-down` (calm scroll-down cues, off under reduced motion; plain CSS, since new `@theme` animations didn't reach the dev server), `.liquid-glass` (the navbar's glass surface; in `@layer components`, so utilities override it), `.animate-gentle-pulse` (glow orbs only: it fades to 10–25% and is hidden below md, so never put it on something people need to see), `.animate-twinkle` / `.animate-ember` / `.animate-drift` (visible things that twinkle, glow or float; `ember` animates `scale` so Tailwind v4 `translate` centring still works), `.screen-content-gradient`, `.section-label`. `.texture` exists but is switched off in `layout.tsx`.
- **Painted scenes** (`components/shared/scene-image.tsx`): night illustrations of the mascot with woodland characters, no people, in `public/scenes/`. `SCENES` lists them; `SceneImage` fills its parent and art-directs through `<picture>` (a scene's `tall` file serves screens taller than wide). They're drawn for the dark palette, so a section that sits on one is `.dark` in both themes (with `bg-background text-foreground`, since text colour is inherited from the body) and fades its bottom edge into the page with `mask-b-from-[calc(100%-5rem)] lg:mask-b-from-[calc(100%-8rem)]`: a shorter fade reads as a grey smear in light mode, this one as dusk turning to day. The fade shows whatever is behind the section, so it must match the section below: the home hero sits in a `bg-xo-surface-lowest` wrapper because `#felt` uses that colour (on the page background there was a visible seam). Used by the home hero (campfire) and the /support-us hero (shelter: behind the words with a left shade from `lg`, a 4:3 band above them on phones). Text over a scene gets a shade made from `var(--background)`, never a hex. On the dev server, /support-us sometimes logs a hydration mismatch on the contact dialogs' Radix `aria-controls` IDs: Next's dev-only wrappers around the page differ now and then between server and browser. A production build checked over 10 loads had none, so don't chase it in page code. Measured with `next start` (2026-12-04): the home hero's LCP stays its `h1` (Chrome ignores a full-viewport image), 1.2s on a throttled phone (was 1.1s), the scene 25 KB (phone) / 57 KB (desktop) as AVIF.
- **Document pages (manifesto, pricing, safety) use the ledger style** from `components/shared/ledger.tsx`: `Eyebrow`, `DisplayHeading` (h1), `SectionHeading` (h2), `CardHeading` (h3), `Lead`, `Body`, `Hairline`, `LedgerSection` (label left, content right, hairline above) and `ledgerButton` classes, plus `HeroGlow` for the soft rose/teal light behind each page hero. "Warm Stripe": `font-medium` headings (never semibold/bold), tight tracking, left-aligned, hairline dividers between sections, `rounded-2xl` cards on `bg-xo-surface-lowest`, pill buttons and toggles, no drop shadows. Rose tints (`bg-primary/[0.03–0.04]`) mark the warm moments: the Never band, example quotes, the Plus column, the closing panel. `accent` only marks crisis help. Use these components instead of typing sizes, so the scale stays the same across pages. All three pages use `section-container-wide` and `main.pt-16 md:pt-20`.

---

## Design Standards — consistency is the whole job

The site is being redesigned section by section (branch `feat-site-redesign`) to award level. What makes a site look world-class, and not AI-made, is that every page uses the same few sizes, weights, gaps and widths. Nothing here is new: it writes down what `components/shared/ledger.tsx` and `globals.css` already do, and makes them the rule for **every** page, the landing page included.

### Redesign workflow

1. Work on one part at a time, in the order the user sets (navbar first, then the hero, and so on).
2. When the user hasn't given a direction, show 2–3 options as a published artifact first: live desktop and phone frames, the mobile menu or open state shown, the site's real tokens, logo and copy. The user picks; then build.
3. When the user gives a reference site, follow its structure and behaviour closely, filled with Xolace's own content and tokens. Don't add features the reference has that Xolace has no content for.
4. Build with the existing components and patterns below. Check the result at 375px and 1280px, in light and dark, then run `bun run typecheck`, `bun run lint` and `bun run test`.
5. Anything outside the part being redesigned: flag it and ask.

### Type scale — use the components, never type sizes by hand

| Role | Component (`ledger.tsx`) | Mobile → desktop | Weight / tracking |
|------|--------------------------|------------------|-------------------|
| Page title (one `h1` per page) | `DisplayHeading` | 40px → 56px (md) → 64px (lg) | medium, −0.025em → −0.03em |
| Home hero title (home page only) | `DisplayHeading` + `lg:text-[4.5rem]`, its `Lead` + `lg:text-2xl` | 40px → 56px (md) → 72px (lg); subtitle 24px on lg | medium, −0.03em |
| Section title (`h2`) | `SectionHeading` | 36px → 48px (md) → 56px (lg) | medium, −0.02em → −0.025em |
| Card / item title (`h3`) | `CardHeading` | 20px → 26px | medium, −0.01em |
| Subtitle under a title | `Lead` | 18px → 22px, muted | regular |
| Running text | `Body` | 16px → 17px, muted, `leading-relaxed` | regular |
| Label above a title | `Eyebrow` | 12px, uppercase, 0.14em | regular, muted |
| UI text: nav links, dropdown labels, buttons (`ledgerButton`), footer links, menu links | `text-ui` token | 15px / 24px line | medium for nav and buttons |
| Small UI text: the line under a menu item | `text-ui-sm` token | 13px / 20px line, muted | regular |
| Fine print, captions | — | 12px `text-xs`, muted | regular |

- **Sizes are set once, for the whole site, never for one component.** A size belongs to a role (page title, subtitle, UI text…), not to a component. To make the nav text bigger, change the `text-ui` token in `globals.css`, and every nav link, button and footer link changes with it. Never give one element its own size (`text-[0.9375rem]`) when it plays a role that's in this table.
- UI tokens live in the `@theme inline` block of `globals.css` (`--text-ui`, `--text-ui-sm`). A new token must also be registered in `extendTailwindMerge` in `lib/utils.ts`, or `cn()` mistakes it for a colour and drops it.
- Sections not yet redesigned still use `text-sm` for UI text; move them to `text-ui` when their turn comes.
- Light-mode `--muted-foreground` is `oklch(0.47 0.03 282)` (it used to equal `--foreground`). Text faded further on top of it (`text-muted-foreground/20` to `/50`, about 130 uses) is now lighter in light mode than when it was written: check each one's contrast when its section is redesigned, and prefer plain `text-muted-foreground` for anything people need to read.
- Headings are `font-medium`. Never `font-semibold` or `font-bold` on a heading.
- Headings get `text-balance`. Running text stays under ~65 characters: `max-w-2xl` for `Lead` and `Body`, `max-w-3xl` for `DisplayHeading`.
- If a size you need isn't in the table, ask before adding one. Don't invent `text-[2.2rem]`.
- The home hero is the one place titles go bigger than the table's page title (72px on desktop, chosen by the user), so it always stays above the section titles (36 / 48 / 56px). On phones it can't grow past 40px and keep its three-line limit. Agreed exception: the landing hero headline also drops to 36px below 360px (`max-[359px]:text-[2.25rem]` on its `DisplayHeading`) so it never wraps past three lines on old iPhone SE-size screens. Don't copy it elsewhere without asking.

### Vertical rhythm — the same gaps everywhere

| Between | Gap |
|---------|-----|
| `Eyebrow` → heading | `mt-6` |
| Heading → `Lead` | `mt-8` |
| `Lead` → buttons | `mt-10` |
| Section header → section content | `sectionContentGap` (`mt-10 md:mt-12`) |
| Paragraph → paragraph | `mt-4` (or `gap-4` in a flex column) |
| Cards in a grid | `gap-4 md:gap-6` |
| Inside a card | `p-6 md:p-8`, children `gap-4` |

Use `gap` on flex/grid parents in preference to margins on children. Spacing values come from Tailwind's 4px scale; stick to 1, 1.5, 2, 2.5, 3, 4, 6, 8, 10, 12, 16, 20, 24. Section padding comes only from the section utilities (see Layout Spacing System).

### Motion, speed and the basics every page keeps

- **Entrances:** a section header rises into place through `Reveal` (`components/shared/reveal.tsx`), which `Section` already applies. Don't hand-write `whileInView` fades in new sections.
- **The page's largest paint never fades in.** A page's `h1` and its subtitle render at once; only things below them (buttons, sections) animate in. A JS fade on the home headline held it back to 5.1s on a mid-range phone; rendering it at once made it 1.4s.
- **Work only while seen:** looping animations pause off-screen (`useInView`); the home pipeline starts its first pass when it's reached.
- **Scroll-linked effects** use `useScroll` + `useTransform` with a function for opacity (`(p) => …`), not a range: motion hands range-mapped opacity to the browser's scroll timeline, which measures the whole page instead of the target.
- **Every page sets `alternates: { canonical: "/path" }`** in its metadata. Structured data is built in `lib/` and tested (`homeJsonLd` in `lib/structured-data.ts`, injected with `<` escaped like the FAQ page does); never add a rating to it. Social profile URLs live in `lib/socials.ts`.
- **`SkipLink`** (in the layout) is the first Tab stop on every page and focuses `<main>`.
- **`BackToTop`** (`components/shared/back-to-top.tsx`, in the layout) is on every page: it appears after 400px of scroll, bottom right (`bottom-20` on phones, above the download bar), one 44px circle in `ThemeSwitch`'s pill style, with a 1.5px `--accent` (teal) ring drawn over its border whose `pathLength` follows `scrollYProgress` (no outer track). Tapping it scrolls to the top and focuses `<main>`.
- To measure, build (`bun run build`) and run `next start` on a spare port; dev-server numbers are not representative.

### Sections: one wrapper for every page

When an element can't be a type component (an accordion trigger, a paragraph a shared renderer already owns), use `textStyles.cardHeading` / `textStyles.body` from `ledger.tsx`: the same strings the components use, never retyped sizes.


Every section is built with `Section` from `ledger.tsx`: `<Section id title description eyebrow align width>…content…</Section>`. It sets the section padding (`section-spacing`), the content width (`width`: `"wide"` by default, `"default"`, `"narrow"`, or `"landing"` for the home sections from #felt to #faq), renders the `SectionHeader` and puts `sectionContentGap` before the content, and wires `aria-labelledby` to the title (`<id>-title`). Use `className` for section-level extras (`scroll-mt-16`, `overflow-hidden`, a background) and `headerClassName` to line the header up with narrower content. Don't hand-build a `<section>` with its own padding, container and header. If a section needs something the wrapper can't do, add a prop to the wrapper so every page gets it (that's how `backdrop`, for a section's decorative layers, `CardHeading`'s `as="p"`, for card-size text that isn't a heading, `SectionHeading`'s `as="h3"`, for sub-headings at the section-title size, `fullBleed`, for content that runs edge to edge under a page-width header, and `labelledBy`, for a section that places its own `SectionHeader` beside its content, came about). The home page's `#flow` and `#felt` are the reference uses.

Section titles are short (a few words, like "You've felt this." or "Understood, then supported."); the longer thought goes in `description`, which `SectionHeader` caps at `max-w-xl` so it runs about two lines on desktop. A full-sentence title becomes a wall of type.

Every section header is `SectionHeader` from `ledger.tsx` (optional `eyebrow`, the `title` as the h2, optional `description`, `align="start"` by default or `"center"`), and the section's content after it takes `sectionContentGap`. The fonts, sizes and gaps live in those two, so changing them there changes every page. Don't hand-build an eyebrow + `SectionHeading` + `Lead` stack in a section, and don't type a header-to-content margin. Leave the eyebrow out unless it says something the title doesn't. Sections not yet redesigned move to `SectionHeader` when their turn comes; the home page's animation section (`#flow`) is the first to use it.

### Shape, colour and interaction

- Radii: buttons, pills, toggles `rounded-full`; cards and panels `rounded-2xl`; small hover backgrounds (nav links, icon buttons) `rounded-md` or `rounded-full` to match their siblings.
- Buttons: `ledgerButton.primary` / `.secondary` / `.ghost` / `.link`. Next to a primary, use `.secondary` (neutral fill), not `.ghost`, so the two don't read as the same colour twice. To make one smaller, override padding with `cn(ledgerButton.primary, "px-4 py-2")`; don't write a new button style.
- Borders and dividers: `border-border` (or `/60` on glass surfaces) and `Hairline`. No drop shadows on cards.
- Every interactive element has a hover state, a visible `focus-visible` state, and a touch target of at least 44px on phones (`min-h-11` / `size-11`).
- Active page: `text-primary` plus `aria-current="page"`. Never colour alone without the attribute.

### Navbar (`components/shared/navbar.tsx`)

Fixed, full-width and `h-16` (64px). The glass is a separate layer behind the contents: a `motion.div` with `.liquid-glass` (thin gradient fill, a sheen in `::before`, a bright top lip, a soft shadow; no bottom line) plus `backdrop-blur-2xl backdrop-saturate-200 backdrop-brightness-105`. Its opacity follows the scroll (`useScroll` + `useTransform`, 0 → 1 over the first `GLASS_FADE_PX`), so at the top the bar is clear and the hero shows through, and the glass appears as you scroll. It's a motion value, so scrolling never re-renders the header. Write backdrop filters as these utilities: a `backdrop-filter` inside `globals.css` is dropped by the CSS build. Contents sit in `section-container-wide` so the logo lines up with page content. Logo left (`XolaceLogo size="sm"`, 40px; scaled to 32px on phones), links centred inside a solid track (`.liquid-glass-track h-10 rounded-full px-0.5`: the phone menu's `--background` with a `--border` hairline, chosen 2026-12-04 so it reads clearly over the hero scene; the old translucent near-black groove was murky. 36px items; the theme switch and the phone menu button use the same track, at 40px and 36px), and `ThemeSwitch` on the right on every screen size. There is no "Get the app" in the bar. Phones get a 56px bar (`h-14 md:h-16`; the sheet sits at `top-14`). The dropdown panel is solid `bg-background`.

- **Every item in the bar uses one class, `navItemClass()` in `desktop-nav.tsx`**, links and dropdown triggers alike: `text-ui` medium, 36px tall in a 40px track. Items have no background of their own: one `SlidingPill` (`layoutId="nav-pill"`, `bg-secondary ring-1 ring-border shadow-sm`: a step apart from the solid track; the theme switch's pill matches) glides to the hovered or focused item, stays on an open dropdown (the menu's `value` is controlled for this), and rests on the current page. The current page's text is `text-primary`, the lit item's `text-foreground`, the rest muted. Dropdown items and every phone menu row are `text-ui` too: the nav has one text size.
- Theme: `ThemeSwitch` (`components/shared/theme-switch.tsx`) on desktop and phone alike: sun and moon side by side in a `.liquid-glass-track`, icons only, 36px on phones and 40px on desktop, the current theme on a raised pill (`layoutId="theme-pill"`) that slides across on click or tap, `aria-pressed` on each button, the new theme spreading out as a circle from the tapped button through a view transition (`revealTheme` in `lib/theme-transition.ts`, 500ms, instant under reduced motion; the "D" hotkey uses it too, from the switch). Each option keeps a 44px touch area through an invisible `::after`. It shows no current option until mounted, so server and client HTML match.
- Phone bar: logo, theme switch and the menu button (a 44px `size-11 -m-1` button drawing a 36px circle, so it lines up with the switch and stays easy to tap). The right-hand group is `shrink-0` below `md` (both sides are `flex-1` only on desktop, to centre the links). Mobile and desktop are sized separately: don't force phone sizes onto desktop or the reverse.
- With `asChild`, put classes on `NavigationMenuLink`, never on the child `Link`: Radix Slot joins class strings without `cn()`, so the primitive's `text-xs` and `hover:bg-muted` would win (this made plain links render at 12px).

- **Every nav item lives in `PRIMARY_NAV` in `lib/navigation.ts`. Never add links inside the components.**
  - A plain link: `{ href: "/blog", label: "Blog", icon: Newspaper }` (the icon shows in the phone menu).
  - A dropdown with an arrow: `{ label: "Resources", children: [...] }`. Each child takes `href`, `label`, a lucide `icon`, and `external: true` for other sites or files (opens in a new tab, shows ↗).
  - Order in the array is the order on screen, on desktop and phone alike.
  - A page that isn't built yet keeps its entry with `soon: true`: listed with a "Soon" tag (`SoonTag`), plain text, not focusable, and a tap does nothing. Delete the flag when the page ships. The bar is Product · Community · About · Resources (option B, chosen 2026-11-30); Manifesto and Safety live in the dropdowns as Our approach and Safety & privacy; Pricing is "Pricing" (it was "Xolace Plus" until 2026-12-05: visitors scan menus for the word Pricing). About holds Our story, Our approach, Safety & privacy and Press (Press is about the company, so it left Resources on 2026-12-05).
- Desktop: `components/shared/desktop-nav.tsx`, built on the shadcn `NavigationMenu` (`components/ui/navigation-menu.tsx`, Radix: opens on hover or click, arrow keys, Escape). A dropdown is a panel centred under the links, two columns of icon + label (no descriptions, so there's no second text size). Each item goes in the dropdown its topic belongs to, whatever the count: an odd number leaves a gap in the last row, and that is fine (user, 2026-12-05). Never move an item to another dropdown to even the rows. Style overrides live in `desktop-nav.tsx`; the primitive stays as generated (apart from the `cn` import fix).
- Below `md` everything moves into `components/shared/mobile-menu.tsx`: a full-screen sheet under the 56px bar. Mobile is the priority: most visitors are on phones. While it's open the bar drops its glass and takes the same `bg-background`, so bar and sheet read as one surface. Every `PRIMARY_NAV` entry is a row in one rounded card (icon tile, label, chevron; phone-settings style); a dropdown is a row that expands in place (shadcn `Accordion`, `type="single" collapsible`: one dropdown open at a time, and the one holding the current page starts open). Its links hang off a guide line that drops from the parent's icon (`ul.ms-8`; the line and branches are `::after`/`::before` on each `li`), text only, shifted in, in `text-muted-foreground`; the current page's branch and text turn pink. Any number of dropdowns looks the same. The card's last row is "Get the app" (`GET_APP_LINK` in `lib/navigation.ts`, pink icon tile), the nav's only download entry. On an iPhone/iPad it links straight to the App Store and on Android to Google Play, in the same tab so the phone opens the store app (`useStoreUrl` in `hooks/use-store-url.ts` over `detectMobilePlatform`/`storeUrlFor` in `lib/store.ts`, unit-tested; iPads that report as a Mac are caught by their touchscreen). Any other device, and the server render, gets `/#download`: it closes the menu first and pushes the hash on the next tick, because unlocking the scroll would otherwise cancel a same-page jump. Below the card: a "Need to talk to someone now?" panel with the region's crisis lines (`CrisisLineList`, faint `accent` border and tint, numbers in the text colour, since `accent` is too light for text in light mode). No store buttons in the drawer. Opening unrolls the sheet top-down with `clip-path` (no reflow) and drops the rows in one after another; closing reverses it. Reduced motion shows and hides it instantly. While open: `useScrollLock` (`hooks/use-scroll-lock.ts`) fixes the body in place (stops iOS touch scroll and Lenis; restores the position on close, unless a link went to another page), `useInertOutside` (`hooks/use-inert-outside.ts`) makes the rest of the page inert, focus moves to the first link once the sheet has opened, and the sheet itself scrolls (`data-lenis-prevent`, `overscroll-contain`). It closes on Escape (focus back to the button), on navigation, on tapping a link, and when the screen widens past `md`. Closed, it is `visibility: hidden` and `inert`. The menu icon turns into the X. Every top-level entry, dropdowns included, has a lucide `icon` in `PRIMARY_NAV` for these rows; the desktop bar shows them as text only.
- Because the bar is 64px, pages start with `main.pt-16 md:pt-20` and sticky elements use `top-24` or lower (`top-28` is the existing value).

### Footer (`components/shared/footer.tsx`)

On every page, in the navbar's container (`section-container-wide`) so the logo lines up with the navbar and page content. Brand column (logo, tagline as `Body`, round 44px social buttons, Product Hunt badge) beside a `nav aria-label="Footer"` of three columns, Xolace · Help · Legal & contact (chosen 2026-12-05), from `FOOTER_NAV` in lib/navigation.ts: every page link is the nav's own entry (`fromNav(href)`, which throws for a missing or Soon page), so a page has the same name in the bar, the phone menu and the footer; only legal pages and emails are footer-only (`Eyebrow` labels; links in `text-ui`, regular, full muted colour, 44px rows on phones, ↗ on links to other sites). Under a hairline: the crisis line (`CrisisLineInline`) and the copyright as 12px fine print at full muted colour. Social URLs come from `lib/socials.ts`.

## Architecture

### Routing — Page → Component Pattern

Route files only export `metadata` and delegate rendering to a `*Page` component. No markup lives in `app/*/page.tsx`.

```
app/page.tsx              →  components/landing/page/HomePage.tsx
app/manifesto/page.tsx    →  components/manifesto/page/ManifestoPageV2.tsx
app/about/page.tsx        →  components/about/page/AboutPage.tsx
app/faq/page.tsx          →  components/faq/page/FaqPage.tsx
app/press/page.tsx        →  components/press/page/PressPage.tsx
app/pricing/page.tsx      →  components/pricing/page/PricingPage.tsx
app/safety/page.tsx       →  components/safety/page/SafetyPage.tsx
app/privacy/page.tsx      →  components/privacy/page/PrivacyPage.tsx
app/terms/page.tsx        →  components/terms/page/TermsPage.tsx
app/lantern/[slug]/page.tsx → components/lantern/page/LanternEntryPage.tsx
app/gift/[code]/page.tsx  →  components/gift/page/GiftPage.tsx
```

### Provider Stack (`layout.tsx`)

```
ThemeProvider (next-themes — defaultTheme="system": follows the device until the visitor picks light or dark (switch or "D"), then keeps that choice in localStorage)
  └─ MotionProvider (motion/react — respects prefers-reduced-motion)
       └─ Navbar + <div.texture /> + {children} + Footer
```

`SmoothScroll` (Lenis) wraps only the landing page, not the global layout.

### Component Organisation

```
components/
  landing/        # One file per landing page section + page/HomePage.tsx
  manifesto/      # v2/ is active; top-level v1 components are kept but unused
  shared/         # Navbar + MobileMenu, Footer, SmoothScroll, MobileDownloadBar, ledger.tsx (type scale)
  ui/             # shadcn primitives + custom UI (Iphone, Marquee, Spotlight…)
  socials/        # Brand SVG icons (TikTok, Instagram, LinkedIn, WhatsApp) — no lucide equivalent
providers/        # MotionProvider (and future PostHogProvider)
lib/              # utils.ts (cn helper). site.ts's SITE_DESCRIPTION is also the home hero's subline (rendered from it). structured-data.ts builds the home schema.org graph; socials.ts holds the social profile URLs. store.ts picks the visitor's app store from the user agent (store URLs stay in links.ts). Any "Get the app" outside the phone menu uses `GetAppLink` (`components/shared/get-app-link.tsx`): the visitor's store on iPhone/iPad and Android, `/#download` elsewhere. kindlings.ts is the shelf of five named Kindlings. team.ts is the single source for founder data — import from here, not from component files.
                  # navigation.ts (navbar + mobile menu links), links.ts (store + whitepaper URLs), site.ts (default description), region.ts, crisis-resources.ts, pricing.ts, plans.ts (Free vs Plus rows), safety.ts (every /safety claim and the "Not built yet" gaps, each with its source), product-hunt.ts (post ID, launch window, badge URLs; `ProductHuntBadge` renders nothing while the ID is null), faq-data.ts (the 27 FAQ answers as segments, in six topics; /faq, the landing FAQ and the FAQPage JSON-LD all read it, prices and piece credits come from pricing.ts, the crisis answer swaps region in the browser) — single sources, never inline these values.
hooks/            # use-region.ts — the browser half of the region swap; use-active-section.ts — scroll-spy for sticky menus; use-scroll-lock.ts and use-inert-outside.ts — for overlays like the phone menu
utils/supabase/   # Browser client factory — getSupabaseBrowserClient()
```

### Form Pattern

Forms are always split into two files:
1. **The form component** (`*-form.tsx`) — owns state, Supabase call, success/error UI
2. **The section wrapper** (`*-section.tsx` or `*-cta.tsx`) — owns the copy and layout

Reference: `waitlist-form.tsx` + `waitlist-cta.tsx`. Every new form (supporters, contact, etc.) follows this exact split.

### Landing Page Section Order

The home page has one job (reference/website-idea-roadmap.md): take someone who has never heard of Xolace to downloading it, along one arc: **"I feel seen" → "this is what it does" → "I trust them" → "these are real people" → "I'm downloading this."** Each section has one job on that arc, and no two sections do the same job. Agreed with the user on 2026-11-29; sections marked *to do* are perfected one at a time, on the `Section` wrapper.

```
HomePage.tsx            — <main> is overflow-clip, never overflow-hidden (hidden breaks the pinned phone)
  ├── Hero              — hero/hero.tsx · feel seen, the promise · done. The hero fills the first screen (`min-h-svh`) with the message over the campfire scene (`SceneImage` with `SCENES.campfire`: the 16:9 file on wide screens, the 9:16 one on tall screens; on `md` and up it runs 4% past the bottom, cropping bare ground), the words centred on every screen (`justify-center`, `mt-16` for the navbar; chosen 2026-12-04 knowing the buttons sit over the mascot on desktop) with a soft radial shade behind them: the Product Hunt pill during the launch window, the `DisplayHeading` at the hero size (40/56/72px) with "a name yet." in `text-muted-foreground`, the `Lead`, then two equal-width buttons: `GetAppLink` (`ledgerButton.primary`) and "See how it helps" (`ledgerButton.secondary`, `animate-breathe` with an `animate-nudge-down` arrow), which smooth-scrolls to `#flow`. No store badges in the hero; they live in the download section.
  ├── ProblemSection    — #felt, "You've felt this." · feel seen, recognition · done. Keeps its own composition (colour shapes, the real late-night screen, Monday/Friday tags), its title colours ("felt this." in the rose-to-teal gradient, at the shared title size) and backdrop (via `Section`'s `backdrop`); type and spacing come from the shared system: `Section` header with "It's rarely one big thing. It's one hard week on another, one unspoken thing under the next." (compounding, docs §2), each moment an `Eyebrow` time plus `CardHeading as="p"`, and the closing line "Catch it on Monday, before you carry it into Friday." as a centred `Lead`. The screenshot (`public/app-images/late-night-input.jpeg`) is a real late-night entry ("…like something sitting on my chest… I just wish I could name it"), echoing Monday's moment
  ├── Flow              — hero/flow.tsx, #flow, "Understood, then supported." · what it does, the idea (the animation) · done. a left-aligned `SectionHeader` ("Understood, then supported.": the hero says why Xolace exists, this section says what happens, so the two never repeat each other) on the animation row's left edge, then the Beams pipeline (typed words → the Fire node, labelled "Your Mirror" → Kindling → shelf of five). The headline never wraps past three lines. On desktop the pipeline row is centred (`lg:grid-cols-[22rem_minmax(0,39rem)] lg:justify-center lg:gap-24`: the typed line's column sets its box's width, the 96px gap gives its beam into the Fire a visible length, and that beam starts flush against the box via `flushStart`; every other beam keeps the 6px `GAP`). Each statement in `scenarios.ts` must stay under about 75 characters so its typing ends before the first beam. The animation itself is unchanged; don't alter it when restyling the hero
  ├── HowItWorks        — how-it-works/, #paths, "Inside the app": "A few minutes, most days." · what you actually do, four real app screens · done. Keeps its design (desktop: steps scroll past one pinned phone, each title lit while active; phones: a tap-through stories player). One `Section` header for both layouts (the old one rendered twice and repeated the hero); step titles are `SectionHeading as="h3"`, counters `Eyebrow`, step text `Lead`, nothing faded. The crisis-check note moved to TrustSection
  ├── CaughtEarly       — caught-early/, #early, "Caught early. Most of what weighs on us builds quietly." (two tones, the second sentence `text-muted-foreground`) · preventive care and proactive support, one example week · done (direction A "Scrub the week", 2026-12-04). One stage in a `rounded-2xl` panel: the day's text on the left (`Eyebrow` time in `text-primary`, `SectionHeading as="h3"`, `Lead`, a "Next: Tuesday" / "Back to Monday" `ledgerButton.secondary`), a real app screen on the right in the site's iPhone frame (`Iphone` from `components/ui/iphone.tsx`, whose SVG is made click-through with `[&>svg]:pointer-events-none` so the Tuesday hotspot can be tapped), and under them `WeekKeys` (`week-keys.tsx`): Mon–Sun in a 7-column row, a key for each beat day (`aria-pressed`) and plain labels for the quiet days, a line that fills pink up to the day on show. On phones the keys row leads the card (`order-first`). Four beats from `beats.ts` (Monday "You say it." → Tuesday "It checks back." → Thursday "It sees what's building." → Sunday "It leaves the light on."); every day's text stays in the server HTML (`hidden` until shown). Screens are real captures from the app on a test account in `public/app-images/caught-early/` (`<name>-dark.jpg` and `<name>-light.jpg`: the full 1206×2622 simulator captures scaled to 720×1565, uncropped, so they fill the frame's screen; `ThemedImage` shows the one matching the theme). Tuesday is interactive: a breathing ring over "Still sitting with it" swaps to the answered screen, and focus moves to "See the question again". Sunday lays the notification banner over the home screen. Fine print: "Real screens from the app. The entries are examples." After replacing an image, clear the dev server's image cache (`.next/dev/cache/images`, not `.next/cache/images`) or the old one keeps being served. Every beat must be something the app does today
  ├── TrustSection      — #trust, "Safe to be honest." · trust · done. `Section` header ("Private by default, checked for safety before anything is written back, and never sold."), the hero's button pair (privacy promise as `ledgerButton.primary`, whitepaper as `.secondary`), the four illustrated promise cards (`CardHeading`, `Body`), then the crisis check as a full-width `accent` panel ("Checked before Xolace writes back.", link to /safety): it runs before every reflection, so it belongs with the promises. Only what docs/xolace.md §9/§11 say is true today
  ├── TestimonialsSection — #reviews, "What they found." · real people · done. `Section` with `fullBleed` (header at page width, the two marquee rows edge to edge), description "Real reviews, word for word, from the App Store and Google Play." Six reviews, three per store, quoted exactly; each card on `Body`, labelled by store for screen readers, avatar colours from tokens only. Individual reviews keep their stars; no overall rating figure (too few ratings, never average the two stores)
  ├── StartupProgramsSection — slim strip under the reviews · done. "Member of these startup programs" (an `Eyebrow`; never "Backed by", they're programs, not investors), the Claude, ElevenLabs and Google for Startups logos, the glowing horizon; `aria-label` because it has no title
  ├── LandingFaq        — #faq, "Questions, answered." · last doubts · done. `Section width="default"` (the list fills it, like #trust) with "The ones people ask before they download.", six questions (`homeFaqItems()` / `HOME_FAQ_IDS` in lib/faq-data.ts, tested, the same data as /faq and its JSON-LD) in the shadcn `Accordion` with the `PlusMinus` mark (a bare plus, no circle), questions at `textStyles.cardHeading`, answers at `textStyles.body`, then "See all questions" to /faq
  ├── LaunchSection     — #download, "Carry it with you." · download, the payoff · done. Keeps the full-screen video with the content anchored at the bottom (`Section` with `flex min-h-screen flex-col justify-end`, centred header, "Free to download. Putting what you feel into words is free, and always will be."). The official store badges live here (and the phone's bottom bar), with one price line under them ("Xolace Plus adds more for $9.99 a month or $49.99 a year", from lib/pricing.ts) and "See what's included" to /pricing (user, 2026-12-05). The video mounts only as the section nears (5.7 MB), is `aria-hidden`, and shows a still frame under reduced motion. Keep `id="download"`: the hero's "Get the app" fallback and `MobileDownloadBar` use it
  └── SupportSection    — #support, "Believe in what we're building?" · belief, last · done. A `rounded-2xl` panel from `md` up (on phones no panel, background or padding: the content sits on the page): its own `SectionHeader` (eyebrow "Support Xolace", "You don't need Plus to stand behind it. Share it, cheer it on, or help us take the next step.") beside the three ways to help (`SUPPORT_WAYS` in lib/support-ways.ts, shared with /support-us, on `textStyles`), the button to /support-us; `Section labelledBy` names it
```

**Copy is benefits first** (agreed 2026-12-03): every section leads with what changes for the person, along Xolace's three principles: preventive care (catch it while it's small), proactive support (it checks back on you) and human connection (you're not the only one). Feature names come second. The people who love someone who is struggling suffer too, so looking after your mind early is also care for them (user, 2026-12-06; on /about in Nathaniel's card and at the end of the manifesto). Say it warmly ("for your sake and for theirs"), never as guilt or a duty: many visitors already hold back for fear of being a burden. Show everything Xolace offers, Plus or free; whether a feature is on Plus never decides whether the site shows it. Visitor copy says "Xolace", never "the Fire" (manifesto metaphor only); the companion is Ember. Xolacer chat is live. Prices are the US price, with a note that other countries' prices vary.

Downloads appear in two places only: the hero's "Get the app" and LaunchSection (plus `MobileDownloadBar` on phones). The two "how it works" sections are deliberately different: Flow shows the idea, HowItWorks ("Inside the app") shows the real app; never title both "How it works".

The hero's typed lines and reflections (`hero/scenarios.ts`) are illustrative; consecutive scenarios must light different sets of four. Kindling names, icons and colours come from `lib/kindlings.ts`. Public copy says Kindling "builds" a set, never "picks"/"chooses" (CONTEXT.md). Reduced motion freezes the hero on its fully lit frame; read the media query with `useSyncExternalStore` (server snapshot `false`), not `useReducedMotion`, or hydration mismatches.

Retired from the home page: `PathsSection`, the old `how-it-works.tsx`, `ReflectionsSection` (session quotes without marketing consent), the Flux hero image and the 4.9 rating. `CompanionBridge` and `PhilosophySection` are not in the page either. `three-layers.tsx` (Echo) and `anti-engagement.tsx` ("No streaks") were deleted in #37 for false claims. Do not re-add any of them without discussing first.

`LandingFaq` uses the shadcn `Accordion` (`components/ui/accordion.tsx`). `/faq` deliberately does not: Radix renders no children for a closed item, so its answers would be missing from the server HTML. Keep `/faq` on native `<details>`.

`MobileDownloadBar` is rendered outside `<main>` inside `SmoothScroll` — it's not part of the scroll flow. It uses `DownloadButtons size="sm"` (40px badges, `py-2`) so it stays slim. The badges are `unoptimized`: the optimiser's AVIF step hung on them and left them blank.

### Manifesto Section Order

```
ManifestoPageV2.tsx — the brief from #28, redesigned 2026-12-05 (options picked from an artifact). Every section is Section width="landing", no eyebrows; lists live in lib/manifesto.ts. Show more than tell: each section pairs a few lines with a picture that moves
  ├── OpeningV2       — centred h1 + Lead + equal buttons (Get the app / Read on → #night), then a 2:04 lock screen (lock-screen.tsx, always .dark, notifications arrive one by one) beside the night scene
  ├── SpaceBetween    — two door cards with small pictures (door-pictures.tsx: a post with drifting hearts, a waitlist with you at the back), then the rose "Or name it early." panel with Spectrum (a dot settling in the middle); ends on "before it has a name"
  ├── ItStacks        — StackCurve: the weight rising week on week, drawn on scroll, "Caught here" / "Named here"; then "We work the other end." and the guardrail as a ✓ / ✗ card
  ├── WhyAI           — SplitBar (80/20 fills in), FireCircle (the Fire, the five Kindlings from lib/kindlings.ts, people as lights, with a key under it so the lights read as people) beside NightSteps (write → reflect → Kindling → a person, lit in turn), three "only people" cards (the example quotes were cut at the user's request, 2026-12-04)
  ├── Beliefs         — header beside an accordion, one open at a time; the safety belief links to /safety
  ├── Never           — six lines crossed out in pink as they scroll in, each with its reason
  ├── QuietPart       — CareWeek (three rows over one week: skin cared for daily, the mind usually only once it's bad, with Xolace most days; on phones a hairline divides the rows), the two habits, "Let me go to Xolace." at the section-title size (SectionHeading as="p")
  └── Invitation      — a rose panel around the fire image: "Come home." + "The mirror is free, and always will be." and the hero's button pair
```

`lib/site-copy.test.ts` checks the manifesto's required lines across these files and lib/manifesto.ts; keep each required line on one source line (JSX wrapping splits it). In-view animations on anything that starts at the left edge (a bar that grows, a strike) need a vertical-only margin (`margin: "-80px 0px"`): a plain `"-80px"` also shrinks the sides, and on a phone the element never counts as seen.

### About Section Order

```
AboutPage.tsx — every section is `Section width="landing"`, no eyebrows (redesigned 2026-12-04)
  ├── AboutHero      — centred h1 + Lead, two equal-width buttons ("Read the letter" → #letter, "Our approach" → /manifesto), HeroGlow faded at the bottom
  ├── FounderLetter  — #letter, "Why we built it.": one rose-tinted card, Nathaniel's headshot and name left, the letter (`FOUNDER_LETTER` in lib/about.ts) right
  ├── TeamSection    — #team, "The people behind it.": 2×2 cards, round headshot, name, role under it, bio (lib/team.ts)
  └── ContactSection — #contact, "Get in touch.": two whole-card `mailto:` links (`ABOUT_CONTACTS` in lib/about.ts) with a pink send circle, then Press kit and whitepaper buttons
```

### Support Xolace (/support-us)

The layout was kept as it was (user, 2026-12-05; the promises strip under the hero was then removed at their request) and moved onto the shared system: the shelter-scene hero (no eyebrow, `section-container-landing`), the ways to help as `Section width="landing"` with cards on `CardHeading`/`Body`, each with a labelled `ledgerButton.secondary` (Read our approach, Share Xolace, Write to us) in place of the old 36px arrow circles, and the closing card as option B from the artifact: a faint rose panel (`border-primary/20 bg-primary/[0.04]`) with the header and two equal buttons ("Write to us" opens the form, hello@ as a mailto) beside the mascot (`/logo/favicon.png`, `animate-drift`), the mascot above and everything centred on phones. Not the old inverted `bg-foreground` card. The contact form's title and text use `textStyles`. The closing panel is `MascotPanel` (components/shared/mascot-panel.tsx), shared with /faq.

### Pricing (/pricing)

```
PricingPage.tsx — redesigned 2026-12-05 from an artifact (hero B, plans B, no questions section, closing A); the nav calls it "Pricing"
  ├── PricingPlans — client, one Section for the hero and the table (holds the billing choice and the region's price)
  │   ├── PricingHero — centred h1 + Lead + BillingToggle (the theme switch's look, "Save N%" on Yearly, 44px on phones)
  │   └── PlanTable   — one grid: the section header beside the Free and Plus price cards from lg (above them on phones), then every row of lib/plans.ts with Free and Plus in line; each cell names its plan on phones. Plus is the only pink (its card's border and tint, its name). Both buttons are GetAppLink ("Get the app", "Try Plus"): Plus is bought in the app
  │   (lib/plans.ts follows the app's code for 1.18, checked 2026-12-07, not docs/xolace.md §11, which is stale. Talk and Pieces run on credits: show credits, never talk minutes. Credit packs get their own section later.)
  └── PricingClose — the crisis promise as an accent panel, then MascotPanel "Start free." with the store badges and the price fine print (`actionsClassName`, `note`)
```

### FAQ (/faq)

```
FaqPage.tsx — redesigned 2026-12-05 from an artifact (hero C, questions C, closing B; questions A was built first and swapped for C); main.pt-16 md:pt-20, every section Section width="landing"
  ├── FaqBrowser — client: one Section (HeroGlow backdrop) for the hero and the questions, so the search sits near what it filters (mt-16 md:mt-20 down to the tabs, user, 2026-12-05); holds their shared query. Everything stays in the container: no row bleeds past the side padding
  │   ├── FaqHero  — centred h1 + Lead + a search box (role="search", 44px clear button) that filters questions and answers by every word typed
  │   └── FaqList  — topic tabs (role="tablist", arrow keys; each topic has a lucide `icon` in lib/faq-data.ts) over one topic's questions, a sideways-scrolling row on phones. Every topic and answer is in the server HTML (the others `hidden`). A search sets the tabs aside and shows matches from every topic under their names. /faq#<question> or #<topic> opens that topic and question. Questions are native <details name="faq">: one answer open at a time across the page (user, 2026-12-05). Topic names are h2 (sr-only beside the tabs), questions h3, both at textStyles.cardHeading
  └── FaqContact — MascotPanel: "Still have a question?", "Email support" (support@ mailto) + "Other ways to reach us" (/about#contact). /support was taken off (2026-12-05, its content repeated /faq and /about) and redirects to /faq
```

The app's Help item on the Pieces composer opens `/faq#pieces`, so keep the Pieces topic's id. A question id must never equal a topic id: /faq#<id> looks up both (tested). Opening a topic from the hash also scrolls the phone's tab row to its tab.

`PlusMinus` takes `on="details"` for a native <details> (`group/faq` on it, `group/faq-q` on its summary).

### Press Section Order

```
PressPage.tsx — every section is Section width="landing", no eyebrows (redesigned 2026-12-05 from an artifact: hero B, brief A, files C, contact A). Every fact and file lives in lib/press.ts (price from pricing.ts, founders from team.ts)
  ├── PressHero        — centred h1 "Writing about Xolace?" + Lead, "Email the press team" (mailto) / "Get the files" (#files), then three real app screens fanned out in the site's iPhone frame, fading into the page
  ├── PressBoilerplate — #brief, "Xolace, in brief.": the paragraph to copy (`CopyButton`, components/shared/copy-button.tsx, also on /gift) in one card, then PRESS_FACTS as a dl, label left from md
  ├── PressAssets      — #files: one list, a row per file (logos, then app screens, then founders): a small preview (no tile behind the logos; the founder's round headshot, while the full photo downloads), name and details, and a Download button (an icon circle on phones)
  └── PressContact     — #contact: ContactCards, the same two mailto cards as /about (components/shared/contact-cards.tsx)
```

The old "Same-day response, Monday–Friday" line was left out until the founders confirm it.

### Safety Section Order

```
SafetyPage.tsx — every section is `Section width="landing"`, no eyebrows (redesigned 2026-12-05 from an artifact: A, C, A, A, A, A, A). Every claim comes from lib/safety.ts word for word; a claim's `label` and `icon` are only for its drawn version
  ├── SafetyHero     — the region's crisis line first (SafetyCrisisCard: a card on phones, one strip from md, with `DANGER_LINE` under it: the only place on the site that line appears, by the user's choice, 2026-12-05), then centred h1 + Lead + "What's in place" (#check) / "Not built yet" (#gaps)
  ├── SafetyCheck    — #check: four level cards, each one bar fuller (SafetyLevels; crisis in rose), then the other claims as icon + label + text
  ├── SafetyCrisis   — #crisis: CrisisFlow (one phone stepping through the real screens in `CRISIS_FLOW`: thinking, the reflection with its “I hear you.” offer, the people who answer; it steps on while in view, a tap on a step stops it there), then `GetHelpGuide` (the app's Get help now page with numbered pins, `GET_HELP_POINTS`, matching a numbered list), then three promises. Screens are in public/crisis (591×1280, the frame's screen ratio); the words typed on them are a real test entry, kept by the user's choice (2026-12-05), and the in-session lines on them (112, “Free, 24/7”) are shown as the app has them, also the user's choice, though lib/crisis-resources.ts still holds those back
  ├── SafetyXolacers — #xolacers: the four steps before the role (XolacerPath, a line drawing down) beside an example chat and what guards it
  ├── SafetyAge      — #age: AgeLine (under 13 dashed, 13+ rose, 18+ rose into teal). The age gap was closed and removed on 2026-12-07: the app asks a date of birth before Xolacer chats and letters and refuses under-18s (checked in the app's code)
  ├── SafetyNot      — #not: crossed out in pink with the reason (the manifesto's Never pattern), then the no-clinician line in a rose panel
  └── SafetyGaps     — #gaps: GAPS as open circles in a rose panel
```

`SafetyBackdrop` (an icon in rings, centred behind the content and faint) is on three sections only: the hero, #xolacers and #not; the user asked for it beneath the content, not on every section or pushed to an edge. The topic ids (#crisis, #age, #xolacers, #not) are linked from lib/faq-data.ts: keep them. A client component can't take a claim with its `icon` from a server one (lucide icons are functions), so client components read lib/safety.ts themselves (`XolacerPath`). At crisis the app still reflects, then offers help (founder-confirmed 2026-12-05 from the screens); docs/xolace.md §8 and §9 still say the session is replaced. `safety-ledger.tsx`, `safety-nav.tsx`, `safety-topics.tsx` and `hooks/use-active-section.ts` are unused since the redesign and kept until the user decides to delete them.

Founder photos: `headshot` in lib/team.ts points at 400×400 face-centred crops in `public/founders/headshots/` (the full photos put the face at the top of a square frame). Anything clickable must look clickable at rest, not only on hover: phones have no hover.

`Experience` was cut (it duplicated How it works). The v1 files at the top of `components/manifesto/` are unused, except `invitation.tsx`.

### Share previews

`metadataBase`, Open Graph and the X card live in `app/layout.tsx`; `app/opengraph-image.tsx` draws the 1200×630 image for every page. It can't read CSS variables, so its colours are the dark tokens from `globals.css` converted to hex — the one allowed exception to the tokens-only rule. Change the tokens first, then the hex.

### Lantern share links

A Lantern entry shared from the app is `https://www.xolaceinc.com/lantern/<slug>?from=share`. With the app installed the phone opens it directly; otherwise `/lantern/[slug]` shows a preview only (cover, kind, title, dek, story descriptor, read time) and the store buttons. The entry body is never on the web.

- `lib/lantern-preview.ts` reads the preview server-side from `GET {XOLACE_CONVEX_SITE_URL}/lantern/preview?slug=`, with a 3s timeout, `revalidate: 3600` and zod validation. It returns `ok`, `not_found` (404/400, or a slug that isn't kebab-case, checked before any request) or `unavailable` (env missing, timeout, 5xx, bad body). `not_found` → `notFound()`; `unavailable` → the generic "This piece lives in the Xolace app" page. Never let it throw.
- The page is `noindex` through metadata, not `robots.txt`: a robots.txt Disallow would also stop X's unfurl bot. Don't add `/lantern/*` to the sitemap.
- `lib/app-links.ts` holds the Team ID, bundle id, Android package and the Play app-signing SHA-256, and builds `/.well-known/apple-app-site-association` and `/.well-known/assetlinks.json` (route handlers in `app/.well-known/`, so the content type is always `application/json`). Only `/lantern/*` and `/gift/*` open the app. The fingerprint is Google's app signing key from the Play Console, not the EAS upload key; if it's ever malformed, `assetlinks.json` falls back to `[]`.
- Covers render with `next/image` `unoptimized`, since their host isn't in `remotePatterns`.

### Gift links

A gift bought in the app is shared as `https://www.xolaceinc.com/gift/<code>` (codes like `K7QX-29PM`). With the app installed the phone opens it directly; otherwise `/gift/[code]` shows what the gift gives, the name and note its giver signed it with, the code with "Copy code", how to claim it, the store buttons and "Open in Xolace" (`xolace://gift/<code>`). Never anything about an account.

- `lib/gift-lookup.ts` reads the gift server-side with `POST {XOLACE_CONVEX_SITE_URL}/gifts/lookup` (code in the body, `Authorization: Bearer GIFT_LOOKUP_SECRET`, the visitor's address in `X-Visitor-Ip` so the backend rate-limits per visitor), 3s timeout, never cached, zod-validated. It returns `ok`, `not_found` (malformed codes are checked before any request) or `unavailable` (env missing, rate limited, timeout, 5xx, bad body). Never let it throw. Unavailable still shows the code: it may be good.
- A gift that can't be claimed (claimed or cancelled) and an unknown code each get one plain message, no buttons into the app.
- The Play button carries `&referrer=gift_<code>` (`playStoreUrlForGift` in `lib/links.ts`): the app reads Play's install referrer after sign-up and opens the gift. The App Store has no equivalent, so iOS visitors enter the code.
- The metadata never reads the gift, so chat unfurls show nothing the giver wrote. `noindex, nofollow`, `referrer: no-referrer` (the code never leaves as a Referer). Don't add `/gift/*` to the sitemap.

### Region swap

Pages render the `global` region on the server and stay static. In the browser, `useRegion()` (`hooks/use-region.ts`) asks `GET /api/region` once per page load (it maps Vercel's `x-vercel-ip-country` header: GH → `gh`, US → `us`, anything else → `global`) and swaps regional blocks in. `?region=gh|us|global` forces a region for checking.

- Crisis lines come only from `lib/crisis-resources.ts` (verified tiers; 0244 471 279, 112, 18555 and other unverified numbers must not be added back). Render them with `CrisisLineList` / `CrisisLineInline` from `components/shared/crisis-lines.tsx`.
- Prices come only from `lib/pricing.ts` via `getPlusPrice(region)`. Each region stores only `monthlyAmount` and `annualAmount`; every displayed figure (via `billingSummary()`, `annualSavingPercent()`, `pricingDescription()`) is derived, never typed by hand. A piece's credit price comes from `pieceCredits` / `piecePrice()` in the same file, a copy of the app's `PIECE_CREDITS_PER_MINUTE` and `PIECE_LENGTHS_S` (its backend `lib/shared.ts`): change it when the app does.

### Supabase

The only live backend integration is:
- **`waitlist` table** — `WaitlistForm` → `components/landing/waitlist-form.tsx`

New forms must follow `getSupabaseBrowserClient()` from `utils/supabase/client.ts`. Same error/success animation pattern as `WaitlistForm`. Never show a success message for something that wasn't saved.

There is no supporter sign-up: the old `SupportForm` only logged to the console while telling people "You're in", and was removed. If one is built, it writes to a `supporters` table, which needs this migration first:
```sql
create table supporters (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  message text,
  created_at timestamptz default now()
);
```

---

## Layout Spacing System

All section spacing is driven by CSS tokens in `app/globals.css`. **Never hardcode `py-*` or `px-*` on a `<section>` element.** Use the utility classes instead.

| Token | Default | Desktop (`≥768px`) | Meaning |
|-------|---------|---------------------|---------|
| `--section-py` | `4rem` (64px) | `6rem` (96px) | Section top/bottom padding |
| `--section-px` | `1rem` (16px) | same | Section left/right padding — **always equal** |
| `--content-w` | `64rem` (1024px) | — | Standard content max-width |
| `--content-w-wide` | `80rem` (1280px) | — | Wide two-column layouts |
| `--content-w-narrow` | `48rem` (768px) | — | Focused sections (download, etc.) |
| `--content-w-landing` | `67rem` (1072px) of content | — | Home sections from `#felt` to `#faq` (`Section width="landing"`): the width of the `#flow` pipeline row, so every home section shares its edges (chosen 2026-12-04). The reviews keep `fullBleed` cards; only their header takes it |

**Utility classes:**
- `.section-spacing` — full padding (y + x) — use on every `<section>`
- `.section-spacing-y` — vertical only — use when content must be full-bleed horizontally (e.g. marquee)
- `.section-spacing-tight` — 0.6× vertical padding — for ledger sections whose hairline already marks the break
- Containers already carry `--section-px`; never add `.section-spacing-x` to a section that wraps a container (it doubles the side padding)
- `.section-spacing-x` — horizontal only — use on inner containers that need to match section px
- `.section-container` — standard `max-width: --content-w`, centered, no padding
- `.section-container-wide` — `max-width: --content-w-wide`
- `.section-container-narrow` — `max-width: --content-w-narrow`
- `.section-container-landing` — 67rem of content plus the side padding (`--content-w-landing`); only the home page uses it

**Correct section structure:**
```tsx
<section className="section-spacing [optional-bg-class]">
  <div className="section-container">
    {/* content */}
  </div>
</section>
```

**Correct structure for full-bleed (marquee etc.):**
```tsx
<section className="section-spacing-y">
  <div className="section-spacing-x section-container"> {/* header */} </div>
  <div> {/* full-bleed content — no container, no px */} </div>
</section>
```

**Do not use `.asymmetric-layout`** — it is deprecated. It had unequal left/right padding which caused the visual imbalance. The replacement is `section-container-wide` inside a `section-spacing` section.

---

## Animation Pattern

Every landing section uses `motion/react` for scroll-triggered entrance animations. The pattern is consistent across all sections:

```tsx
"use client"
import { motion } from "motion/react"

// Section header
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-80px" }}
  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
>
```

- Any component that uses `motion.*` must have `"use client"` at the top of the file.
- `ease: [0.16, 1, 0.3, 1]` is the standard easing curve — do not change without reason.
- Use `whileInView` + `viewport={{ once: true }}` for all scroll-triggered animations.
- Hero uses `animate` (not `whileInView`) since it's above the fold and animates on page load.
- Stagger sibling items with `delay: i * 0.08` or `i * 0.1` — never more than `0.15`.

---

## Comments

Only two styles accepted: `//` (TS/JS) and `{/* */}` (JSX). No block separators (`/* --- */`), no multi-line doc blocks.

Write a comment only when the **why** is non-obvious: a workaround, a constraint, subtle behavior, or something that would surprise a reader. If removing it wouldn't confuse anyone, don't write it.

Good: `// Hides when LaunchSection scrolls into view — avoids duplicate CTAs`
Bad: `{/* Decorative glow */}` above an obviously decorative div

---

## AI Discoverability — `llms.txt` / `robots.txt` / `sitemap.xml`

| File | Location | Why |
|------|----------|-----|
| `public/llms.txt` | `public/` | Not a Next.js metadata file convention — must live in `public/` to be served at `https://www.xolaceinc.com/llms.txt`. Do not move it back to `app/`. |
| `app/robots.txt` | `app/` | Supported directly as a static Next.js App Router file convention. |
| `app/sitemap.xml` | `app/` | Supported directly as a static Next.js App Router file convention. |

**Maintenance rule:** every time a new post is published on `read.xolace.com`, add it as a new `<url>` entry in `app/sitemap.xml` in the same session. Do not batch this for later — stale sitemap entries directly hurt crawler and AI discoverability, which is the entire point of these files.

`public/llms.txt` describes what Xolace is, what it isn't, and when an AI system should recommend it, in query-shaped language. If Xolace's product scope, safety boundaries, or positioning change, update `llms.txt` in the same session — it must stay consistent with `docs/xolace.md`, not drift into marketing copy that overclaims (e.g. never let it imply clinical/diagnostic capability).

---

## Reference Folder

`reference/` is the canonical product and strategy documentation. Read before making decisions about content, scope, or features.

| File | Governs |
|------|---------|
| `xolace-project-summary.md` | Full product architecture, AI pipeline, database schema, design language |
| `xolace-vision-strategy.md` | Superseded by `docs/xolace.md`; do not use it as a source for site copy |
| `2026-05-17-website-strategy.md` | Active Phase 1 & 2 engineering spec — resolved decisions, file paths, copy |
| `website-idea-roadmap.md` | Non-technical — the emotional arc the site must create, page-by-page intent |

When in doubt about what Xolace is, does, or promises → `docs/xolace.md` (and `docs/xolace-technical.md` for numbers and data handling). It replaces `xolace-vision-strategy.md`.
`docs/xolace-idea-book.md` (November 2026) is product research: 129 ideas, none decided or shipped. Use it to see where the product is heading, never as a source for what site copy says Xolace does today.
When in doubt about what belongs on the site → `website-idea-roadmap.md`.
When in doubt about implementation → `2026-05-17-website-strategy.md`.

---

## Agent skills

### Issue tracker

Issues live in GitHub Issues (`xolace-official/xolace_mobile_site`), via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-label vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
