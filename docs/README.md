# platex docs

The documentation site for [`@nandan-varma/platex`](https://github.com/nandan-varma/platex),
built with [Astro](https://astro.build) + [Starlight](https://starlight.astro.build).
Content lives under `src/content/docs/` as Markdown (`.md`) and MDX (`.mdx`,
for pages that use Starlight components like `Tabs`, `Steps`, and `Aside`).

## Local development

```bash
cd docs
npm install
npm run dev      # http://localhost:4321
```

| Command | Action |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run deploy` | Deploy the `platex-docs` Worker (`cf deploy`) |

## Editing content

Each page is a Markdown/MDX file in `src/content/docs/`:

```
src/content/docs/
  index.mdx                          # landing / overview (splash)
  installation.mdx
  quick-start.mdx
  api-reference.mdx
  guides/
    how-it-works.mdx
    compiling.mdx
    files-and-bibliography.mdx
    cancellation-and-retries.mdx
    request-handlers.mdx
    cli.mdx                          # CLI & watch mode
  rendering/                         # Next.js patterns
    ssr.md                           # Server Components
    csr.md                           # Client Components
    server-actions.md
    route-handlers.md
  frameworks/
    index.mdx                        # framework recipes
    edge.mdx                         # edge & serverless
  deployment/
    service.mdx
    docker.mdx
    server-config.mdx
  reference/
    cli.mdx                          # CLI reference
    http-api.mdx                     # HTTP API
```

The sidebar and site metadata live in `astro.config.mjs`. Add a page by
dropping a new `.md`/`.mdx` file in and adding a `link` entry to the `sidebar`
array. Keep pages that import Starlight components as `.mdx`.

## Deploying to Cloudflare

The docs are a static Astro + Starlight site deployed as the `platex-docs`
Cloudflare Worker at **https://platex.nandan.fyi**. Configuration lives in
`cloudflare.config.ts`; `site` in `astro.config.mjs` matches the production
domain for canonical links and sitemap generation.

Run from the `docs/` directory:

```bash
npm run build
npm run deploy   # cf deploy
```
