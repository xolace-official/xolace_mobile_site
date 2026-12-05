# Project Blueprint: Next.js Marketing Website (the Xolace setup)

> **To the agent reading this:** you are setting up a **new** website project from scratch. It must use the same language, tools, folder structure, conventions and agent workflow as an existing production site (the Xolace marketing site). Everything you need is in this file. Follow the steps in order. Do not swap tools for alternatives you prefer. When a step says "copy verbatim", copy it exactly.
>
> Placeholders: `<project-name>` (folder / package name, kebab-case), `<Brand>` (the product name), `<domain>` (e.g. `www.example.com`). Ask the user for these if they were not given.
>
> When setup is done, stop and report back. The user takes it from there.

---

## 1. The stack

| Layer | Tool | Version used | Notes |
|-------|------|--------------|-------|
| Language | TypeScript (strict) | 5.9 | No plain `.js` source files |
| Runtime + package manager | **bun** | 1.3 | **Never** `npm`, `npx`, `yarn`, `pnpm`. Use `bun`, `bunx` |
| Framework | Next.js (App Router, Turbopack) | 16 | `app/` directory, no `src/` |
| UI library | React | 19 | Server components by default |
| Styling | Tailwind CSS v4 | 4.2 | CSS-first config in `app/globals.css` (no `tailwind.config.js`) |
| Component primitives | shadcn/ui (`radix-lyra` style) + `radix-ui` | shadcn 4 | Added with `bunx shadcn@latest add <name>` |
| Animation | `motion` (`motion/react`) | 12 | `LazyMotion` + `m` components, reduced motion respected |
| Icons | `lucide-react` | 0.577 | The only icon source; brand logos are the one exception |
| Theme | `next-themes` | 0.4 | `class` attribute, system default, "D" hotkey |
| Smooth scroll | `lenis` | 1.3 | Landing page only |
| Class helpers | `clsx` + `tailwind-merge` + `class-variance-authority` | — | Combined in `cn()` |
| Forms | `react-hook-form` + `@hookform/resolvers` + `zod` | 7 / 5 / 4 | zod also validates external API responses |
| Toasts | `sonner` | 2 | `<Toaster position="top-center" richColors />` in the layout |
| Extra CSS animations | `tw-animate-css` | 1.4 | |
| Backend (optional) | Supabase (`@supabase/ssr`, `@supabase/supabase-js`, `supabase` CLI) | — | Only if the site needs forms that save data |
| Tests | `bun:test` | built in | Unit tests for `lib/` only |
| Lint | ESLint 9 flat config + `eslint-config-next` | — | |
| Format | Prettier 3 + `prettier-plugin-tailwindcss` | — | No semicolons, double quotes |
| Fonts | `next/font/google`: one sans (DM Sans) + Geist Mono for small labels | — | Swap the sans for the new brand if asked |
| Hosting | Vercel | — | Env vars set in Vercel |
| Issues | GitHub Issues via `gh` CLI | — | |
| Agent | Claude Code with `CLAUDE.md`, project skills, shadcn MCP | — | See §8 |

---

## 2. Setup commands (in order)

The machine is Windows. Commands below work in Git Bash or PowerShell.

```bash
# 0. Check tools
bun --version          # need 1.3+; install from https://bun.sh if missing
git --version
gh --version           # GitHub CLI, for issues and PRs

# 1. Create the Next.js app with bun
bunx create-next-app@latest <project-name> --ts --tailwind --eslint --app --no-src-dir --turbopack --import-alias "@/*" --use-bun
cd <project-name>

# 2. Initialise shadcn/ui (choose: style radix-lyra, base colour zinc, CSS variables yes, icon library lucide)
bunx shadcn@latest init
#    Then overwrite components.json with the one in §3.7

# 3. Runtime dependencies
bun add motion lucide-react next-themes lenis clsx tailwind-merge class-variance-authority radix-ui tw-animate-css sonner zod react-hook-form @hookform/resolvers

# 4. Dev dependencies
bun add -d prettier prettier-plugin-tailwindcss

# 5. Optional: Supabase (only if the site saves form data)
bun add @supabase/ssr @supabase/supabase-js
bun add -d supabase

# 6. First shadcn components the site pattern uses
bunx shadcn@latest add button accordion navigation-menu dialog input textarea form toggle toggle-group

# 7. Agent skills (see §8.3)
bunx skills add shadcn-ui/ui
bunx skills add vercel-labs/agent-skills
bunx skills add emilkowalski/skills
bunx skills add ibelick/ui-skills
bunx skills add millionco/react-doctor

# 8. Verify
bun run typecheck && bun run lint && bun run test && bun run build
```

**shadcn gotcha (check after every `shadcn add`):** shadcn has sometimes resolved `cn` to an unrelated npm package called `cn` (added to `package.json`, imported `from "cn"`). If that happens: `bun remove cn`, and change the import to `import { cn } from "@/lib/utils"`.

**Git:** create the repo, commit the scaffold to `main`, then do all work on feature branches (`feat-*`). Commit only when the user asks.

---

## 3. Config files (copy verbatim)

### 3.1 `package.json` scripts and extras

Merge these into the generated `package.json` (keep `"type": "module"` and `"private": true`):

```json
{
  "type": "module",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "format": "prettier --write \"**/*.{ts,tsx}\"",
    "typecheck": "tsc --noEmit",
    "test": "bun test lib"
  },
  "trustedDependencies": ["unrs-resolver"]
}
```

### 3.2 `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "baseUrl": ".",
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts", ".next/dev/types/**/*.ts"],
  "exclude": ["node_modules", "**/*.test.ts"]
}
```

`*.test.ts` is excluded from `tsc` because `bun:test` types aren't installed; bun runs them.

### 3.3 `eslint.config.mjs`

```js
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Agent worktrees are full copies of the repo, not part of this checkout.
    ".claude/worktrees/**",
  ]),
]);

export default eslintConfig;
```

### 3.4 `.prettierrc`

```json
{
  "endOfLine": "lf",
  "semi": false,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 80,
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindStylesheet": "app/globals.css",
  "tailwindFunctions": ["cn", "cva"]
}
```

### 3.5 `.prettierignore`

```
dist/
node_modules/
.next/
.turbo/
coverage/
```

### 3.6 `postcss.config.mjs`

```js
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
}

export default config
```

### 3.7 `components.json` (shadcn)

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "radix-lyra",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "app/globals.css",
    "baseColor": "zinc",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "rtl": true,
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "menuColor": "default-translucent",
  "menuAccent": "subtle",
  "registries": {}
}
```

### 3.8 `next.config.mjs`

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    remotePatterns: [],
  },
}

export default nextConfig
```

### 3.9 `.mcp.json` (shadcn MCP server for Claude Code)

```json
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}
```

### 3.10 `.claude/settings.json`

```json
{
  "enabledPlugins": {
    "mattpocock-skills@claude-plugins-official": true
  }
}
```

### 3.11 `.gitignore` additions

Keep the Next.js defaults and add:

```
.env*.local
*.tsbuildinfo
next-env.d.ts
.claude/worktrees/
.claude/settings.local.json
```

### 3.12 Environment variables

`.env` (committed, local values only) and production values in Vercel:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY=
```

Server-only secrets never get the `NEXT_PUBLIC_` prefix.

---

## 4. Folder structure

```
<project-name>/
├── app/                      # Routes only. Each page.tsx exports metadata and renders a *Page component
│   ├── layout.tsx            # Fonts, metadata, provider stack, Navbar/Footer/SkipLink/BackToTop/Toaster
│   ├── page.tsx              # → components/landing/page/HomePage.tsx
│   ├── globals.css           # THE design system: tokens, layout spacing, global utilities
│   ├── not-found.tsx
│   ├── opengraph-image.tsx   # 1200×630 share image for every page
│   ├── robots.txt            # static file convention
│   ├── sitemap.xml           # static file convention
│   ├── api/                  # route handlers (e.g. api/region/route.ts)
│   └── <route>/page.tsx      # about, faq, pricing, privacy, terms, …
├── components/
│   ├── landing/              # one file per home-page section
│   │   └── page/HomePage.tsx
│   ├── <route>/              # one folder per page: its sections…
│   │   └── page/<Route>Page.tsx
│   ├── shared/               # used on many pages: navbar, desktop-nav, mobile-menu, footer, ledger.tsx,
│   │                         # reveal.tsx, skip-link, back-to-top, theme-switch, smooth-scroll, logo…
│   ├── ui/                   # shadcn primitives (left as generated) + custom UI pieces
│   ├── socials/              # brand SVG icons that lucide doesn't have (TikTok, Instagram…)
│   └── theme-provider.tsx
├── providers/                # motion-provider.tsx (and later analytics providers)
├── hooks/                    # use-*.ts client hooks (scroll lock, inert outside, media query…)
├── lib/                      # single sources of truth + pure logic, each with a *.test.ts
│   ├── utils.ts              # cn()
│   ├── site.ts               # SITE_URL, SITE_TITLE, SITE_DESCRIPTION
│   ├── navigation.ts         # PRIMARY_NAV: every nav link lives here
│   ├── links.ts              # external URLs (store links, docs)
│   ├── socials.ts            # social profile URLs
│   ├── structured-data.ts    # JSON-LD builders (tested)
│   └── site-copy.test.ts     # sweeps app/ components/ lib/ for banned wording
├── utils/supabase/client.ts  # getSupabaseBrowserClient()
├── supabase/migrations/      # SQL migrations (if Supabase is used)
├── public/                   # images, video, llms.txt
├── docs/
│   ├── agents/               # issue-tracker.md, triage-labels.md, domain.md
│   └── adr/                  # architecture decision records (created when needed)
├── reference/                # product + strategy docs the agent reads before writing copy
├── .claude/
│   ├── settings.json
│   └── skills/               # installed agent skills
├── CLAUDE.md                 # the agent's rulebook (template in §8.1)
├── CONTEXT.md                # domain glossary (product vocabulary)
├── components.json
├── eslint.config.mjs
├── next.config.mjs
├── postcss.config.mjs
├── tsconfig.json
├── .prettierrc / .prettierignore
└── .mcp.json
```

Naming:
- Files: `kebab-case.tsx` (`waitlist-form.tsx`, `use-scroll-lock.ts`). Page components: `PascalCase` in a `page/` folder (`components/about/page/AboutPage.tsx`).
- Exports: named exports (`export function HeroSection`), not default, except Next route files.
- Hooks: `use-<thing>.ts` exporting `use<Thing>`.
- Tests: next to the file, `lib/<name>.test.ts`.

---

## 5. Starter files (copy, then adapt brand values)

### 5.1 `lib/utils.ts`

```ts
import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Registers the custom font sizes from globals.css; otherwise tailwind-merge reads `text-ui` as a colour and drops it next to `text-primary`
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ["ui", "ui-sm"] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

Every new `--text-*` token in `globals.css` must be added to this list.

### 5.2 `app/globals.css` structure

Keep this order. The colour **values** below are the reference brand; replace them with the new brand's colours, but keep every token **name** so components and shadcn keep working.

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@custom-variant dark (&:is(.dark *));

@theme inline {
    --font-heading: var(--font-sans);
    --font-sans: var(--font-sans);

    /* UI type scale: every nav link, button and footer link uses these, so one change here resizes them all */
    --text-ui: 0.9375rem;
    --text-ui--line-height: 1.5rem;
    --text-ui-sm: 0.8125rem;
    --text-ui-sm--line-height: 1.25rem;

    --color-ring: var(--ring);
    --color-input: var(--input);
    --color-border: var(--border);
    --color-destructive: var(--destructive);
    --color-accent-foreground: var(--accent-foreground);
    --color-accent: var(--accent);
    --color-muted-foreground: var(--muted-foreground);
    --color-muted: var(--muted);
    --color-secondary-foreground: var(--secondary-foreground);
    --color-secondary: var(--secondary);
    --color-primary-foreground: var(--primary-foreground);
    --color-primary: var(--primary);
    --color-primary-strong: var(--primary-strong);
    --color-popover-foreground: var(--popover-foreground);
    --color-popover: var(--popover);
    --color-card-foreground: var(--card-foreground);
    --color-card: var(--card);
    --color-foreground: var(--foreground);
    --color-background: var(--background);
    --radius-sm: calc(var(--radius) * 0.6);
    --radius-md: calc(var(--radius) * 0.8);
    --radius-lg: var(--radius);
    --radius-xl: calc(var(--radius) * 1.4);
    --radius-2xl: calc(var(--radius) * 1.8);
    /* Brand surface hierarchy (rename the xo- prefix to the new brand's prefix) */
    --color-xo-surface-lowest: var(--xo-surface-lowest);
    --color-xo-surface-low: var(--xo-surface-low);
    --color-xo-surface-bright: var(--xo-surface-bright);
    --color-xo-outline-variant: var(--xo-outline-variant);
}

:root {
    --background: oklch(0.985 0.002 286);
    --foreground: oklch(0.1649 0.0352 281.8285);
    --card: oklch(1 0 0);
    --card-foreground: oklch(0.1649 0.0352 281.8285);
    --popover: oklch(1 0 0);
    --popover-foreground: oklch(0.1649 0.0352 281.8285);
    --primary: oklch(0.6726 0.2904 341.4084);
    --primary-foreground: oklch(1 0 0);
    /* A deeper primary for anything carrying small text (button fills, light-mode text) so it passes 4.5:1 */
    --primary-strong: oklch(0.55 0.25 345);
    --secondary: oklch(0.9595 0.02 286.0164);
    --secondary-foreground: oklch(0.1649 0.0352 281.8285);
    --muted: oklch(0.9595 0.02 286.0164);
    --muted-foreground: oklch(0.47 0.03 282);
    --accent: oklch(0.8903 0.1739 171.269);
    --accent-foreground: oklch(0.1649 0.0352 281.8285);
    --destructive: oklch(0.6535 0.2348 34.037);
    --border: oklch(0.9205 0.0086 225.0878);
    --input: oklch(0.9205 0.0086 225.0878);
    --ring: oklch(0.6726 0.2904 341.4084);
    --radius: 0.5rem;
    --xo-surface-lowest: oklch(0.965 0.008 286);
    --xo-surface-low: oklch(0.975 0.005 286);
    --xo-surface-bright: oklch(0.94 0.01 286);
    --xo-outline-variant: oklch(0.88 0.015 281);
}

.dark {
    --background: oklch(0.145 0.04 281);
    --foreground: oklch(0.9513 0.0074 260.7315);
    --card: oklch(0.2542 0.0611 281.1423);
    --card-foreground: oklch(0.9513 0.0074 260.7315);
    --popover: oklch(0.2542 0.0611 281.1423);
    --popover-foreground: oklch(0.9513 0.0074 260.7315);
    --primary: oklch(0.6726 0.2904 341.4084);
    --primary-foreground: oklch(1 0 0);
    --primary-strong: oklch(0.55 0.25 345);
    --secondary: oklch(0.2542 0.0611 281.1423);
    --secondary-foreground: oklch(0.9513 0.0074 260.7315);
    --muted: oklch(0.2123 0.0522 280.9917);
    --muted-foreground: oklch(0.6245 0.05 278.1046);
    --accent: oklch(0.8903 0.1739 171.269);
    --accent-foreground: oklch(0.1649 0.0352 281.8285);
    --destructive: oklch(0.6535 0.2348 34.037);
    --border: oklch(0.3279 0.0832 280.789);
    --input: oklch(0.3279 0.0832 280.789);
    --ring: oklch(0.6726 0.2904 341.4084);
    --xo-surface-lowest: oklch(0.12 0.035 281);
    --xo-surface-low: oklch(0.19 0.045 281);
    --xo-surface-bright: oklch(0.30 0.06 281);
    --xo-outline-variant: oklch(0.38 0.07 281);
}

@layer base {
    * { @apply border-border outline-ring/50; }
    body { @apply bg-background text-foreground; }
    html { @apply font-sans; scroll-behavior: smooth; }
}

/* Light-mode primary text uses the deeper shade so it passes contrast; dark mode is untouched */
:root:not(.dark) .text-primary { color: var(--primary-strong); }

/* Layout spacing system: edit these tokens and every section updates */
:root {
    --section-py:        4rem;   /* 64px vertical section padding, mobile */
    --section-px:        1rem;   /* 16px horizontal padding */
    --content-w:        64rem;   /* 1024px standard content width */
    --content-w-wide:   80rem;   /* 1280px wide layouts */
    --content-w-narrow: 48rem;   /* 768px focused single column */
}

@media (min-width: 768px) {
    :root { --section-py: 6rem; }
}

@layer utilities {
    .section-spacing       { padding-top: var(--section-py); padding-bottom: var(--section-py); }
    .section-spacing-tight { padding-top: calc(var(--section-py) * 0.6); padding-bottom: calc(var(--section-py) * 0.6); }
    .section-spacing-y     { padding-top: var(--section-py); padding-bottom: var(--section-py); }
    .section-spacing-x     { padding-left: var(--section-px); padding-right: var(--section-px); }

    .section-container,
    .section-container-wide,
    .section-container-narrow {
        width: 100%;
        margin-left: auto;
        margin-right: auto;
        padding-left: var(--section-px);
        padding-right: var(--section-px);
    }
    .section-container        { max-width: var(--content-w); }
    .section-container-wide   { max-width: var(--content-w-wide); }
    .section-container-narrow { max-width: var(--content-w-narrow); }

    .scrollbar-none {
        scrollbar-width: none;
        &::-webkit-scrollbar { display: none; }
    }
}

/* Global animations: calm and slow, and switched off under reduced motion */
@keyframes gentle-pulse {
    0%, 100% { opacity: 0.1; }
    50% { opacity: 0.25; }
}
.animate-gentle-pulse { animation: gentle-pulse 4s ease-in-out infinite; }

@media (prefers-reduced-motion: reduce) {
    .animate-gentle-pulse { animation: none; opacity: 0.2; }
}

::selection {
    background: oklch(from var(--primary) l c h / 0.3);
    color: var(--primary);
}
```

Rule: a `backdrop-filter` written inside `globals.css` is dropped by the CSS build. Use Tailwind's `backdrop-blur-*` utilities in components instead.

### 5.3 `app/layout.tsx`

```tsx
import type { Metadata } from "next"
import { DM_Sans, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "sonner"
import { cn } from "@/lib/utils"
import { MotionProvider } from "@/providers/motion-provider"
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site"

const sans = DM_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: "variable",
  variable: "--font-sans",
})

const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "<Brand>", template: "%s | <Brand>" },
  description: SITE_DESCRIPTION,
  openGraph: { type: "website", siteName: "<Brand>", description: SITE_DESCRIPTION },
  twitter: { card: "summary_large_image", description: SITE_DESCRIPTION },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      // globals.css sets smooth scrolling on <html>; this tells Next to switch it off during route changes
      data-scroll-behavior="smooth"
      className={cn("antialiased font-sans", sans.variable, mono.variable)}
    >
      <body>
        <ThemeProvider>
          <MotionProvider>
            {/* SkipLink, Navbar go here once built */}
            {children}
            {/* Footer, BackToTop go here once built */}
            <Toaster position="top-center" richColors />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### 5.4 `components/theme-provider.tsx`

```tsx
"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"

function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem {...props}>
      <ThemeHotkey />
      {children}
    </NextThemesProvider>
  )
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

// Pressing "D" toggles light/dark, except while typing
function ThemeHotkey() {
  const { resolvedTheme, setTheme } = useTheme()

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (!event.key || event.key.toLowerCase() !== "d") return
      if (isTypingTarget(event.target)) return
      setTheme(resolvedTheme === "dark" ? "light" : "dark")
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [resolvedTheme, setTheme])

  return null
}

export { ThemeProvider }
```

### 5.5 `providers/motion-provider.tsx`

```tsx
"use client"

import { LazyMotion, MotionConfig, domAnimation } from "motion/react"

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
```

Because of `LazyMotion`, components import `m` (`import { m as motion } from "motion/react"`), not the full `motion`.

### 5.6 `components/shared/reveal.tsx` (the one entrance animation)

```tsx
"use client"

import { m as motion } from "motion/react"

const ease = [0.16, 1, 0.3, 1] as const

// The site's one entrance: content rises gently into place the first time it scrolls into view.
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
```

### 5.7 `components/shared/ledger.tsx` (the type scale and `Section` wrapper)

This file is the heart of the design system. Every heading, paragraph, section and button on every page comes from it. Copy it as is.

```tsx
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Reveal } from "@/components/shared/reveal"

// The one type scale for every page: medium-weight headings, tight tracking, left-aligned.
// Server components on purpose, so client sections can import them without crossing the client boundary.

type TextProps = { children: ReactNode; className?: string; id?: string }

// The same styles as CardHeading and Body, for elements that can't be those components
export const textStyles = {
  cardHeading:
    "text-xl leading-snug font-medium tracking-[-0.01em] text-foreground md:text-[1.625rem] md:leading-[1.15]",
  body: "text-base leading-relaxed text-muted-foreground md:text-[1.0625rem]",
} as const

export function Eyebrow({ children, className }: TextProps) {
  return (
    <p className={cn("text-xs tracking-[0.14em] text-muted-foreground uppercase", className)}>
      {children}
    </p>
  )
}

export function DisplayHeading({ children, className }: TextProps) {
  return (
    <h1
      className={cn(
        "text-[2.5rem] leading-[1.05] font-medium tracking-[-0.025em] text-balance text-foreground md:text-[3.5rem] md:leading-[1.03] lg:text-[4rem] lg:tracking-[-0.03em]",
        className
      )}
    >
      {children}
    </h1>
  )
}

export function SectionHeading({
  children,
  className,
  id,
  as: Tag = "h2",
}: TextProps & { as?: "h2" | "h3" }) {
  return (
    <Tag
      id={id}
      className={cn(
        "text-[2.25rem] leading-[1.1] font-medium tracking-[-0.02em] text-balance text-foreground md:text-5xl md:leading-[1.05] lg:text-[3.5rem] lg:tracking-[-0.025em]",
        className
      )}
    >
      {children}
    </Tag>
  )
}

export function CardHeading({
  children,
  className,
  as: Tag = "h3",
}: TextProps & { as?: "h3" | "p" }) {
  return <Tag className={cn(textStyles.cardHeading, className)}>{children}</Tag>
}

export function Lead({ children, className }: TextProps) {
  return (
    <p className={cn("text-lg leading-[1.45] text-muted-foreground md:text-[1.375rem]", className)}>
      {children}
    </p>
  )
}

export function Body({ children, className }: TextProps) {
  return <p className={cn(textStyles.body, className)}>{children}</p>
}

type SectionHeaderProps = {
  title: ReactNode
  description?: ReactNode
  eyebrow?: string
  id?: string
  align?: "start" | "center"
  className?: string
}

export function SectionHeader({
  title,
  description,
  eyebrow,
  id,
  align = "start",
  className,
}: SectionHeaderProps) {
  const center = align === "center"
  return (
    <div
      className={cn(
        "flex flex-col",
        center ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <SectionHeading id={id} className={eyebrow ? "mt-6" : undefined}>
        {title}
      </SectionHeading>
      {description && (
        <Lead className={cn("mt-8 max-w-xl", center && "mx-auto")}>{description}</Lead>
      )}
    </div>
  )
}

// The gap between a section's header and its content, on every page
export const sectionContentGap = "mt-10 md:mt-12"

const sectionWidths = {
  default: "section-container",
  wide: "section-container-wide",
  narrow: "section-container-narrow",
} as const

type SectionProps = {
  id?: string
  title?: ReactNode
  description?: ReactNode
  eyebrow?: string
  align?: "start" | "center"
  width?: keyof typeof sectionWidths
  className?: string
  headerClassName?: string
  // Decorative layers behind the content; mark them aria-hidden
  backdrop?: ReactNode
  // Content runs edge to edge while the header keeps the page width
  fullBleed?: boolean
  // For a section that places its own SectionHeader: the id of that header's title
  labelledBy?: string
  children: ReactNode
}

// The wrapper every section uses: padding, width, header (revealed on scroll) and the standard content gap
export function Section({
  id,
  title,
  description,
  eyebrow,
  align,
  width = "wide",
  className,
  headerClassName,
  backdrop,
  fullBleed = false,
  labelledBy,
  children,
}: SectionProps) {
  const titleId = title && id ? `${id}-title` : undefined
  const header = title ? (
    <Reveal className={headerClassName}>
      <SectionHeader
        id={titleId}
        title={title}
        description={description}
        eyebrow={eyebrow}
        align={align}
      />
    </Reveal>
  ) : null
  const container = cn(sectionWidths[width], "relative z-10")
  return (
    <section
      id={id}
      aria-labelledby={titleId ?? labelledBy}
      className={cn("section-spacing relative", className)}
    >
      {backdrop}
      {fullBleed ? (
        <>
          {header && <div className={container}>{header}</div>}
          <div className={cn("relative z-10", header && sectionContentGap)}>{children}</div>
        </>
      ) : (
        <div className={container}>
          {header}
          {header ? <div className={sectionContentGap}>{children}</div> : children}
        </div>
      )}
    </section>
  )
}

export function Hairline({ className }: { className?: string }) {
  return <div aria-hidden className={cn("h-px bg-border", className)} />
}

export const ledgerButton = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-full bg-primary-strong px-6 py-3 text-ui text-primary-foreground transition-colors hover:bg-primary-strong/90",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.06] px-6 py-3 text-ui text-foreground transition-colors hover:bg-foreground/[0.1]",
  ghost:
    "inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 px-6 py-3 text-ui text-primary transition-colors hover:bg-primary/[0.06]",
  link: "inline-flex items-center gap-1.5 text-ui text-primary transition-colors hover:text-primary/75",
}
```

### 5.8 Route → page component pattern

`app/about/page.tsx` (no markup in route files):

```tsx
import type { Metadata } from "next"
import { AboutPage } from "@/components/about/page/AboutPage"

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description: "One sentence about this page.",
}

export default function About() {
  return <AboutPage />
}
```

`components/about/page/AboutPage.tsx`:

```tsx
import { AboutHero } from "@/components/about/about-hero"
import { TeamSection } from "@/components/about/team-section"

export function AboutPage() {
  return (
    <main id="main" tabIndex={-1} className="pt-16 md:pt-20">
      <AboutHero />
      <TeamSection />
    </main>
  )
}
```

A section:

```tsx
import { Section, CardHeading, Body } from "@/components/shared/ledger"

const ITEMS = [
  { title: "First thing", body: "Why it matters." },
  { title: "Second thing", body: "Why it matters." },
] as const

export function TeamSection() {
  return (
    <Section id="team" title="Short title." description="The longer thought goes here, about two lines.">
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex flex-col gap-4 rounded-2xl bg-xo-surface-lowest p-6 md:p-8">
            <CardHeading>{item.title}</CardHeading>
            <Body>{item.body}</Body>
          </div>
        ))}
      </div>
    </Section>
  )
}
```

### 5.9 `utils/supabase/client.ts` (only if Supabase is used)

```ts
import { createBrowserClient } from "@supabase/ssr"

export const getSupabaseBrowserClient = () =>
  createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY!
  )
```

### 5.10 `lib/site.ts` and a test

```ts
// lib/site.ts
export const SITE_URL = "https://<domain>"
export const SITE_TITLE = "<Brand>: one-line promise"
export const SITE_DESCRIPTION = "One or two sentences that describe the product."
```

```ts
// lib/site.test.ts — bun:test, run with `bun run test`
import { describe, expect, test } from "bun:test"
import { SITE_URL } from "./site"

describe("site", () => {
  test("uses https", () => {
    expect(SITE_URL.startsWith("https://")).toBe(true)
  })
})
```

Create `lib/site-copy.test.ts` that reads every file in `app/`, `components/`, `lib/`, `public/llms.txt` and fails on banned or retired wording (the list comes from the product docs). If it fails, fix the copy, never loosen the pattern.

---

## 6. Conventions (the rules every change follows)

### Engineering
- **No repetition.** Check for an existing component, hook or `lib/` value before creating one.
- **Small, focused files.** Sections are split into sub-components. Data lives in typed arrays/objects outside JSX, then `.map()`.
- **Single sources of truth in `lib/`.** Nav links (`navigation.ts`), URLs (`links.ts`, `socials.ts`), prices, FAQ data, team data, site description. Components import them, never retype them. Pure logic in `lib/` gets a `*.test.ts`.
- **Typed props everywhere.** No `any`.
- **Server components by default.** `"use client"` only when the file uses state, effects, browser APIs or `motion`.
- **Ask before:** installing a package not in `package.json`, adding a font, adding a new type size, or refactoring anything outside the task.

### Styling
- **Colours only from `globals.css` tokens** (`bg-primary`, `text-muted-foreground`, `var(--accent)`). No hex/rgb/oklch in components. Exception: `app/opengraph-image.tsx`, which can't read CSS variables (hex copies of the dark tokens).
- **Type only through `ledger.tsx`**: `DisplayHeading` (one h1 per page), `SectionHeading` (h2), `CardHeading` (h3), `Lead`, `Body`, `Eyebrow`; UI text uses the `text-ui` / `text-ui-sm` tokens. Never `text-[0.93rem]` on one element. A size belongs to a role, set once in a token.
- Headings are `font-medium` + `text-balance`, never semibold/bold. Running text `max-w-2xl`.
- **Sections only through `Section`.** Never hand-build a `<section>` with its own padding/container/header. If it can't do something, add a prop to `Section` so every page gets it.
- **Spacing:** Eyebrow → heading `mt-6`; heading → Lead `mt-8`; Lead → buttons `mt-10`; header → content `sectionContentGap`; paragraphs `gap-4`; card grids `gap-4 md:gap-6`; card padding `p-6 md:p-8`. Use the 4px scale (1, 1.5, 2, 2.5, 3, 4, 6, 8, 10, 12, 16, 20, 24). Never `py-*`/`px-*` on a section.
- **Shapes:** buttons, pills, toggles `rounded-full`; cards `rounded-2xl` on `bg-<brand>-surface-lowest`; no drop shadows on cards; dividers with `Hairline` / `border-border`.
- **Buttons:** `ledgerButton.primary` / `.secondary` / `.ghost` / `.link`. Next to a primary use `.secondary`. Smaller: `cn(ledgerButton.primary, "px-4 py-2")`.
- **Icons:** `lucide-react` only. Brand logos lucide lacks go in `components/socials/`.

### Motion
- `motion/react` with `LazyMotion` (`m as motion`). Easing `[0.16, 1, 0.3, 1]`. Stagger `i * 0.08`, never above `0.15`.
- Section entrances come from `Reveal` (already in `Section`). Don't hand-write `whileInView` in new sections.
- The page's `h1` and subtitle never fade in (largest paint). Looping animations pause off-screen (`useInView`).
- Respect reduced motion. For media-query state that affects markup, read it with `useSyncExternalStore` (server snapshot `false`) to avoid hydration mismatches.
- Calm motion: fades and gentle rises, no bounce.

### Accessibility
- `SkipLink` is the first Tab stop and focuses `<main id="main" tabIndex={-1}>`.
- Every interactive element: hover state, visible `focus-visible`, 44px touch target on phones (`min-h-11` / `size-11`).
- Current page: `text-primary` **and** `aria-current="page"`.
- Text contrast ≥ 4.5:1 in light and dark. Avoid faded text (`text-muted-foreground/50`) for anything people must read.
- Decorative layers `aria-hidden`.

### SEO and discoverability
- Every page sets `alternates: { canonical: "/path" }` in metadata.
- `app/robots.txt`, `app/sitemap.xml` as static files; `public/llms.txt` describes the product honestly for AI systems.
- Structured data (JSON-LD) built in `lib/structured-data.ts`, tested, injected with `<` escaped.
- `app/opengraph-image.tsx` draws the share image.

### Forms
Always two files: `*-form.tsx` (state, zod validation, Supabase call, success/error UI) and `*-section.tsx` / `*-cta.tsx` (copy and layout). Never show success for something that wasn't saved.

### Comments
Only `//` and `{/* */}`. No block separators or doc blocks. Comment only the non-obvious **why**.

### Layout must-haves (build early)
- Navbar: fixed, `h-14 md:h-16`; links from `PRIMARY_NAV` in `lib/navigation.ts` (never inline); desktop via shadcn `NavigationMenu`; phones get a full-screen sheet menu with scroll lock and focus handling.
- Pages start with `main.pt-16 md:pt-20`; sticky elements `top-24` or lower.
- Footer in `section-container-wide`, links from `lib/`.
- `ThemeSwitch`, `BackToTop`, `SkipLink` in the layout.

---

## 7. Daily workflow

```bash
bun run dev          # dev server (Turbopack)
bun run build        # production build
bun run lint         # ESLint
bun run format       # Prettier on all .ts/.tsx
bun run typecheck    # tsc --noEmit
bun run test         # bun:test on lib/
bunx shadcn@latest add <component>   # then check for the `cn` gotcha
```

Every change, before calling it done:
1. Check the result at **375px** and **1280px**, in **light** and **dark**.
2. Run `bun run typecheck`, `bun run lint`, `bun run test`.
3. For performance numbers, `bun run build` then `bun run start -- -p <spare port>`; dev-server numbers don't count.

Design work: one part at a time, in the order the user sets. With no direction from the user, show 2–3 options (live desktop + phone frames, real tokens and copy) and let them pick before building. With a reference site, follow its structure using this project's content and tokens.

Git: feature branches (`feat-*`), small descriptive commits ("Add the pricing toggle"), commit/push only when asked, PRs into `main`.

---

## 8. Agent setup (Claude Code)

### 8.1 `CLAUDE.md` (create at the repo root)

Write a `CLAUDE.md` with these sections, filled in for this project. It is a living document: when a new pattern is set or a rule confirmed, update it in the same session.

1. **Read this file first. Always.**
2. **Engineering Standards**: the Engineering + Styling rules from §6.
3. **Package Manager: bun only**: the command list from §7 and the shadcn `cn` gotcha.
4. **Installed Packages**: the table from §1 (what each is for), so no one adds a duplicate.
5. **Icons**: lucide only, brand logos in `components/socials/`.
6. **Environment Variables**: names and what reads them.
7. **What <Brand> Is**: the product in a few lines, and the website's one job.
8. **Design Language**: colours, surfaces, typeface, motion feel, global utility classes.
9. **Design Standards**: the type-scale table, the vertical-rhythm table, motion rules, `Section` rules, shape/colour/interaction, navbar and footer specs.
10. **Architecture**: route → page component map, provider stack, component organisation, form pattern, page section order (each section's one job).
11. **Layout Spacing System**: the token table and the section/container utilities.
12. **Animation Pattern**: the `Reveal` pattern and easing.
13. **Comments**: the rule from §6.
14. **AI Discoverability**: `llms.txt`, `robots.txt`, `sitemap.xml` rules.
15. **Reference Folder**: which doc governs what.
16. **Agent skills**: issue tracker, triage labels, domain docs (§8.2).

### 8.2 `docs/agents/`

- `issue-tracker.md`: issues live in GitHub Issues, used through `gh` (`gh issue create/view/list/comment/edit/close`). External PRs are not a request surface.
- `triage-labels.md`: the five labels `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`.
- `domain.md`: before exploring, read `CONTEXT.md` (domain glossary) and `docs/adr/`. Use the glossary's terms. Flag conflicts with an ADR instead of silently overriding. Missing files are created lazily, not upfront.

Create the labels:

```bash
gh label create needs-triage; gh label create needs-info; gh label create ready-for-agent; gh label create ready-for-human; gh label create wontfix
```

### 8.3 Skills, plugin and MCP

Installed into `.claude/skills/` (tracked by `skills-lock.json`):

| Skill | Source |
|-------|--------|
| `shadcn` | `shadcn-ui/ui` |
| `vercel-react-best-practices` | `vercel-labs/agent-skills` |
| `web-design-guidelines` | `vercel-labs/agent-skills` |
| `find-animation-opportunities` | `emilkowalski/skills` |
| `improve-animations` | `emilkowalski/skills` |
| `fixing-motion-performance` | `ibelick/ui-skills` |
| `react-doctor` | `millionco/react-doctor` |

Install with `bunx skills add <source>` (pick the skills listed above when prompted). Plus:
- Plugin `mattpocock-skills@claude-plugins-official` enabled in `.claude/settings.json` (§3.10).
- shadcn MCP server in `.mcp.json` (§3.9).

### 8.4 Product docs

- `CONTEXT.md`: glossary of the product's own words (what each term means, which synonyms to avoid).
- `reference/`: strategy and product docs, plus a `website-idea-roadmap.md` stating the emotional arc of the site and each page's job. The agent reads these before writing copy.
- `docs/<brand>.md`: the source of truth for what the product is and does today. Site copy never claims more than this says.

---

## 9. Done checklist (report this back to the user)

- [ ] App created with bun; all scripts in §3.1 run.
- [ ] Configs from §3 in place; shadcn initialised with `radix-lyra`; `cn` imports from `@/lib/utils`.
- [ ] Folder structure from §4 created (empty folders can hold a `.gitkeep`).
- [ ] Starter files from §5 in place; brand colours swapped into the tokens (or the user asked to keep the reference ones).
- [ ] `app/page.tsx` → `components/landing/page/HomePage.tsx` renders one `Section` using `ledger.tsx`.
- [ ] `CLAUDE.md`, `CONTEXT.md`, `docs/agents/*`, `.mcp.json`, `.claude/settings.json`, skills installed.
- [ ] `bun run typecheck`, `bun run lint`, `bun run test`, `bun run build` all pass.
- [ ] Initial commit on `main` (only if the user asked), work continues on a `feat-*` branch.
