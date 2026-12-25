---
name: design-system
description: >
  Design system do site e portfólio pessoal da Veronica Magno, feito em shadcn/ui.
  This skill should be used before writing or changing any screen, page, section or component
  of her personal portfolio: "cria a home", "faz a página do case", "adiciona um botão",
  "monta o menu", "usa o meu design system", "usa o shadcn", "isso está no design system?",
  "revisa o código do site". Also use when working in the repository veronica-magno-portfolio.
  Not for Optiml work, which has its own design system.
---

# Design system do portfólio (shadcn/ui)

Build every interface of Veronica's personal portfolio from this system. Reply in Portuguese; keep site copy in English first, with a Portuguese version.

## The system

- Repository: `veronica-magno-portfolio`. Next.js (App Router), Tailwind CSS v4, shadcn/ui with style `base-nova`, primitives from **Base UI** (not Radix), icons from `lucide-react`.
- Components: `components/ui/*`. Import as `@/components/ui/button`.
- Theme: the CSS variables in `app/globals.css` (`:root` for light, `.dark` for dark). This is the only place where colors and radius live.
- Saved themes: `themes/vero.json` (her brand, in use) and `themes/shadcn.json` (the library default).
- Content: `content/site.ts` (every text, English and Portuguese) and `content/projects.ts` (the project list) and `content/cases.ts` (the project pages). Never write site copy inside a component.
- Pages: `/` is one page (hero, showcase, `#work`, `#about`, skills map, contact); projects listed in `content/cases.ts` have their own page at `/work/<id>`.
- Site pieces: `components/site/*` (hero, interface-showcase, project-list, project-previews, about, skills-map, case-page, header, footer). Motion: `components/motion/*` and `lib/motion/*`.
- Living page: `/design-system` shows every token and component, and lets her edit colors.

When the repository is available, its files win over this text. Read `components.json` and `app/globals.css` first. When it is not available, say so and write code that fits the structure above.

## Rules

1. **Component first.** Look in `components/ui`. If it is missing, add it with `npx shadcn@latest add <name>`. Write custom markup only when shadcn/ui has nothing for the job, and say so.
2. **Tokens only.** Use `bg-primary`, `text-muted-foreground`, `border-border`. Never a hex value, `bg-blue-500`, `text-white` or a manual `dark:` color.
3. **Surface and text go in pairs.** `bg-primary` with `text-primary-foreground`, `bg-card` with `text-card-foreground`.
4. **Emphasis words** in titles use `text-emphasis`, through the title markup below.
5. **`primary` is a surface, not a text color.** Her brand primary is yellow (`#f2bd2e`), unreadable as text on a light background. Use `text-foreground` for text and links.
6. **Variants before classes.** Use `variant` and `size`. This project adds Button `variant="inverse"` and `variant="line"` (transparent, solid outline) and sizes `pill` and `pill-sm`, Card `size="lg"` and `variant` (`plain`, `secondary`, `primary`, `glass`), and an `icon` prop on AccordionTrigger. Use `className` for layout only.
7. **Links are links.** A link that looks like a button is `LinkButton` from `@/components/site/link-button`; a plain internal link is `TransitionLink`. Both run the page transition.
8. **Base UI API.** Use `render`, never `asChild`. `Select` needs `items`. `ToggleGroup` and `Accordion` values are arrays.
9. **Spacing with `flex`/`grid` and `gap-*`**, never `space-x-*` or `space-y-*`. Use `size-*` when width equals height.
10. **Icons in buttons** take `data-icon="inline-start"` or `"inline-end"` and no size class.
11. **Full composition.** Card with its Header, Title and Content; Dialog and Sheet always with a Title; forms with `FieldGroup` and `Field`; Avatar with a Fallback.
12. **Responsive and accessible.** Works from 360px up. Text contrast is at least 4.5:1. Icon-only buttons have `aria-label`. Motion respects `prefers-reduced-motion`.

13. **Bands.** The site is a stack of full-width color bands. Each band is a section with one of these classes plus `bg-background text-foreground`; the class switches every token inside it. Repeat the class name in `data-band` so the menu picks up the color.

| Class | Band | Where |
| --- | --- | --- |
| `dark` | black | hero, about, project pages, footer |
| `light` | white paper | showcase, skills map |
| `band` | blue | "Magno.", work, "My philosophy" |
| `band-primary` | yellow | hero bio |
| `band-emphasis` | orange | "Let's talk" |

Add `paper` (black and color bands) or `paper-white` (white bands) for the crumpled paper texture. The work band stays flat.

14. **No widows.** Never leave one word alone on the last line. `tidy()` already joins the last two words of all copy in `content/`; titles use `text-balance`.

## Type

Bricolage Grotesque (condensed, 800) for titles, Archivo for text and labels, Anton for short tags. Use these classes from `styles/type.css`: `type-display` (page title), `type-statement` (section titles), `type-title` (cards, projects), `type-label` (small labels), `type-condensed` (tags).

In `content/site.ts`, `_words_` inside a title take the emphasis color.

## Motion

Reuse what exists before writing new motion:

- `SiteMain`: page wrapper. Anything with `data-reveal` inside it fades up on scroll.
- `SplitText`: section title whose words rise one by one.
- `Hero` with `lib/motion/hero-physics.ts`: the giant name and the loose interface pieces (Matter.js). A new piece is a `.piece` element with `data-look` (`primary`, `band`, `emphasis`, `ink`, `paper`).
- `Loader` (the asterisk that opens like a window) and `Cursor`. `data-cursor="Text"` shows text in the cursor; `data-magnetic` makes a button follow the mouse; `roll` makes a pill button roll its text over orange.
- New animations use GSAP through `@/lib/motion/gsap` with `useGSAP`, and check `reducedMotion()`.

## Add a project

Write both languages. Ask Veronica for facts, dates and results; never invent them.

1. **In the list:** add a block to `content/projects.ts`; the array order is the order on the page. Give it `video` + `poster`, or a `preview` (a small interface in `components/site/project-previews.tsx`), or neither: the text card then takes the full width. `link` points outside the site.
2. **With its own page:** add the same id to `content/cases.ts`. The page `/work/<id>` is created by itself. Each section is a list of blocks: `heading`, `text`, `cards`, `stats`, `steps`, `screens`, `compare`, `agents`, `flow`. They are drawn in `components/site/case-blocks.tsx`.
3. **Screens still missing:** leave `media` out. Only the text card shows, never an empty frame.

Looping videos use `LoopVideo`, which loads and plays only near the screen.

## References

Read the one that matches the task:

- `references/styling.md`: tokens, variants, spacing
- `references/composition.md`: cards, overlays, tabs, empty states, toasts
- `references/forms.md`: fields, groups, validation
- `references/icons.md`: icons in components
- `references/base-vs-radix.md`: Base UI API. Follow the `base` examples
- `references/customization.md`: theming and extending components
- `references/cli.md`: shadcn commands

They come from the official shadcn/ui skill (MIT, `references/LICENSE-shadcn.md`). For a component's current API, run `npx shadcn@latest docs <name>`.

## Before finishing

Run in the repository and fix what appears:

```bash
npm run check:ds
npm run typecheck
npm run lint
```

Outside the repository, run `node "${CLAUDE_PLUGIN_ROOT}/scripts/check-design-system.mjs" <folder>`. A justified exception takes a `ds-ignore` comment on the line above, with the reason. Then look at the page in light and dark mode, on a phone and on a desktop width.

When a new component enters the system, add it to `components/design-system/showcase.tsx`.
