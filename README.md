# DeXin Portfolio

Personal portfolio of **Tan De Xin**, front-end developer.
React 19 + TypeScript 6 + Vite 8 + Tailwind CSS 4.

Requires Node.js 20.19+ or 22.12+. Uses Yarn 4, pinned in `.yarn/releases/`, so
any globally installed `yarn` (even 1.x) runs the right version.

## Running it

```bash
yarn               # install dependencies
yarn dev           # dev server
yarn build         # typecheck, then production build to dist/
yarn preview       # serve the production build
yarn typecheck     # tsc --noEmit
yarn lint          # eslint
```

## Design system

Every colour is a CSS custom property declared in [`src/index.css`](src/index.css).
Light is the base palette; the dark palette redefines the same variable names
under both `prefers-color-scheme: dark` and `[data-theme="dark"]`.

The `@theme inline` block at the top of `src/index.css` maps each token to a Tailwind colour (`bg-panel`,
`text-ink`, `border-rule`, …), so **components never need a `dark:` variant** —
switching the theme swaps the variables underneath them.

Theme resolution order:

1. An inline script in `index.html` applies a stored choice before first paint,
   so there is no flash of the wrong palette.
2. With no stored choice, the OS preference wins and keeps winning.
3. The nav toggle pins a theme to `localStorage`.

Four breakpoints beyond the Tailwind defaults are declared as `--breakpoint-*`
variables in the `@theme` block (Tailwind 4 sorts all breakpoints by width):

| Screen | Width  | What it does                              |
| ------ | ------ | ----------------------------------------- |
| `duo`  | 820px  | stack cards go two-up                     |
| `wide` | 900px  | project body splits caption from prose    |
| `spec` | 940px  | hero splits headline from the spec card   |
| `rail` | 1080px | sections gain their sticky gutter label   |

## Layout

```
src/
  App.tsx                 section order
  data/                   all copy and content — no strings in markup
    site.ts               identity, nav items, contact channels
    projects.ts           project entries
    skills.ts             skill groups and meter levels
  components/
    layout/               Nav, Footer, Wrap, Section (the gutter rail)
    sections/             Hero, Work, Stack, Contact
    ui/                   Button, Chip, Meter, Reveal, Toast
  hooks/                  useReveal, useActiveSection, useTheme
  lib/                    clipboard, motion
  stores/toastStore.ts    zustand store for form feedback
```

Editing content means editing `src/data/` — the components read from it.

## Accessibility

- All motion is gated behind `prefers-reduced-motion: reduce`.
- Skill meters carry `role="img"` with a text label; the legend's copies are
  `aria-hidden` since their text already says it.
- The clipboard button reports its result to a visually hidden `aria-live`
  region, and falls back to `execCommand` where the async Clipboard API is
  blocked.
- Project screenshots have alt text describing the screen, not the product name.
- The mobile menu is a modal dialog: focus moves into it on open and back to
  the trigger on close, and it is `inert` while closed.

## Contact form

Posts to Formspree (`FORM_ENDPOINT` in
[`src/components/sections/Contact.tsx`](src/components/sections/Contact.tsx))
and reports through the toast store. A hidden `_gotcha` honeypot field lets
Formspree drop bot submissions.
