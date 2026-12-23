# Veronica Magno: portfolio

Site pessoal em Next.js, com [shadcn/ui](https://ui.shadcn.com) como design system.

## Começar

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Páginas: `/`, `/work`, `/about` e `/design-system`.

## Mudar textos e cases

- `content/site.ts`: todo o texto do site, em inglês e português
- `content/projects.ts`: os cases Radicant e Mozart
- `public/photos` e `public/videos`: imagens e vídeos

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
- `components/site/`: cabeçalho, rodapé, lista de projetos e seções
- `components/motion/` e `lib/motion/`: animações (GSAP e Lenis)
- `styles/`: tipografia e estilos de animação
- `fonts/`: Mona Sans e Brier
- `components/design-system/`: a página do design system
- `claude-plugin/`: o plugin que ensina este design system ao Claude

## Publicar

Cada envio para a branch `main` atualiza o site no GitHub Pages (`.github/workflows/deploy.yml`). Na primeira vez, escolha **GitHub Actions** em Settings > Pages > Source.

## Pendências

- A foto de perfil é provisória (Jacky Zeng, Unsplash). Troque `public/photos/perfil-editorial.jpg` e `public/photos/placeholder-perfil.jpg`.
- Antes de tornar o repositório público, confirme que a licença da fonte Brier permite distribuir o arquivo.

## Conferir

```bash
npm run check:ds    # cores e elementos fora do design system
npm run typecheck
npm run lint
```
