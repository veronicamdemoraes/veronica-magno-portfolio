# Veronica Magno: portfolio

Site pessoal em Next.js, com [shadcn/ui](https://ui.shadcn.com) como design system.

## Começar

```bash
npm install
npm run dev
```

Abra http://localhost:3000. O design system fica em `/design-system`.

## Mudar as cores

Edite na página `/design-system`, copie o tema e peça ao Claude para aplicar. Ou use os comandos:

```bash
npm run theme                      # lista os temas
npm run theme -- vero              # aplica as cores da marca
npm run theme -- shadcn            # volta ao padrão
npm run theme -- --save meu-tema   # guarda o tema atual
```

## Onde fica cada coisa

- `app/globals.css`: cores e cantos em uso
- `themes/`: temas guardados
- `components/ui/`: componentes shadcn/ui
- `components/design-system/`: a página do design system
- `claude-plugin/`: o plugin que ensina este design system ao Claude

## Conferir

```bash
npm run check:ds    # cores e elementos fora do design system
npm run typecheck
npm run lint
```
