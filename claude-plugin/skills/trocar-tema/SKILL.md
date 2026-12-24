---
name: trocar-tema
description: >
  Troca cores, cantos ou o tema inteiro do portfólio da Veronica Magno (shadcn/ui).
  This skill should be used when she says "muda a cor do botão", "quero outra cor",
  "aplica este tema", "aplica este tema no site", "deixa os cantos mais redondos",
  "volta para o tema padrão", "usa as cores da Vero", or pastes a CSS block with
  :root and .dark variables. Not for Optiml work.
---

# Trocar o tema

Change the look in one place, `app/globals.css`, and let every component follow. Never change a color inside a component to satisfy a theme request.

## Choose the path

- **She pasted a theme** (CSS copied from the design system page): save it to a temporary `.css` file and run `npm run theme -- <file>.css`.
- **She named a saved theme**: `npm run theme -- shadcn` or `npm run theme -- vero`. `npm run theme` lists them.
- **She asked for one color**: edit that variable in both `:root` and `.dark` of `app/globals.css`.
- **She wants to explore**: point her to the design system page (`/design-system` in the site), where she edits colors live and copies the result.

## What each request means

| Request | Tokens |
| --- | --- |
| Amarelo: botão e faixa da apresentação | `primary` and `primary-foreground` |
| Laranja: palavras em destaque, "Magno.", faixa do próximo projeto | `emphasis` |
| Fundo do site | `background` and `foreground` |
| Cards | `card` and `card-foreground` |
| Menus e janelas | `popover` and `popover-foreground` |
| Texto mais claro ou apagado | `muted-foreground` |
| Bordas | `border` and `input` |
| Contorno de foco | `ring` |
| Texto sobre o laranja | `emphasis-foreground` |
| Faixa azul (projetos, "Magno.") | `band`, `band-foreground`, `band-card`, `band-muted` |
| Cantos | `radius` |

The site shows light (white paper) and dark (black) bands at the same time, so a change to `background` in `:root` moves the white bands and in `.dark` the black ones.

## Always

1. Change light and dark together, unless she asks for one only.
2. Check that text on its surface has at least 4.5:1 contrast. If her color fails, apply the closest shade that passes for the text and tell her in one line.
3. Offer to keep a theme she likes: `npm run theme -- --save <nome>`.
4. Show the result with a screenshot or the page, then say what changed in plain words.
