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
- Saved themes: `themes/shadcn.json` (default look) and `themes/vero.json` (her brand colors).
- Living page: `/design-system` shows every token and component, and lets her edit colors.

When the repository is available, its files win over this text. Read `components.json` and `app/globals.css` first. When it is not available, say so and write code that fits the structure above.

## Rules

1. **Component first.** Look in `components/ui`. If it is missing, add it with `npx shadcn@latest add <name>`. Write custom markup only when shadcn/ui has nothing for the job, and say so.
2. **Tokens only.** Use `bg-primary`, `text-muted-foreground`, `border-border`. Never a hex value, `bg-blue-500`, `text-white` or a manual `dark:` color.
3. **Surface and text go in pairs.** `bg-primary` with `text-primary-foreground`, `bg-card` with `text-card-foreground`.
4. **`primary` is a surface, not a text color.** Her brand primary is neon (`#d2ff00`), unreadable as text on a light background. Use `text-foreground` for text and links.
5. **Variants before classes.** Use `variant` and `size`. Use `className` for layout only.
6. **Base UI API.** Use `render={<Link href="…" />}`, never `asChild`. A Button that renders a link also takes `nativeButton={false}`. `Select` needs `items`. `ToggleGroup` and `Accordion` values are arrays.
7. **Spacing with `flex`/`grid` and `gap-*`**, never `space-x-*` or `space-y-*`. Use `size-*` when width equals height.
8. **Icons in buttons** take `data-icon="inline-start"` or `"inline-end"` and no size class.
9. **Full composition.** Card with its Header, Title and Content; Dialog and Sheet always with a Title; forms with `FieldGroup` and `Field`; Avatar with a Fallback.
10. **Responsive and accessible.** Works from 360px up. Text contrast is at least 4.5:1. Icon-only buttons have `aria-label`. Motion respects `prefers-reduced-motion`.

A portfolio also needs large type, imagery and motion that shadcn/ui does not provide. Build those as compositions in `components/` (outside `components/ui`), still using only the tokens.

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
