# shine-tecnologia

Meu site pessoal: projetos, blog e a página do Janus. Next.js 14 (App Router), Tailwind e MDX.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Onde fica cada coisa

| Caminho | O que é |
|---|---|
| `content/projects.ts` | Lista de projetos (home e /projetos) |
| `content/blog/*.mdx` | Posts. O nome do arquivo vira a URL |
| `src/components/diagrams.tsx` | Diagramas usados nos posts |
| `public/blog/` | Imagens dos posts |
| `src/app/janus/` | Página e política de privacidade do Janus |

Post novo: crie `content/blog/<slug>.mdx` com `title`, `date`, `summary` e `tags` no frontmatter.
