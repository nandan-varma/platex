// @ts-check
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// Static Astro + Starlight docs site, built as the `platex-docs` Cloudflare
// Worker. Every page is prerendered; the Worker only serves static assets.
export default defineConfig({
  site: 'https://platex.nandan.fyi',
  session: false,

  integrations: [
    starlight({
      title: 'platex',
      description:
        'Compile LaTeX to PDF in TypeScript. Works in any framework that speaks the Fetch API — on Node.js or the edge.',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/nandan-varma/platex',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/nandan-varma/platex/edit/main/docs/',
      },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Overview', link: '/' },
            { label: 'Installation', link: '/installation/' },
            { label: 'Quick start', link: '/quick-start/' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'How it works', link: '/guides/how-it-works/' },
            { label: 'Compiling LaTeX', link: '/guides/compiling/' },
            {
              label: 'Files & bibliography',
              link: '/guides/files-and-bibliography/',
            },
            {
              label: 'Cancellation, retries & timeouts',
              link: '/guides/cancellation-and-retries/',
            },
            { label: 'Request handlers', link: '/guides/request-handlers/' },
            {
              label: 'CLI & watch mode',
              link: '/guides/cli/',
              badge: { text: 'CLI', variant: 'tip' },
            },
          ],
        },
        {
          label: 'Next.js rendering patterns',
          items: [
            { label: 'Server Components', link: '/rendering/ssr/' },
            { label: 'Client Components', link: '/rendering/csr/' },
            { label: 'Server Actions', link: '/rendering/server-actions/' },
            { label: 'Route Handlers', link: '/rendering/route-handlers/' },
          ],
        },
        {
          label: 'Other frameworks',
          items: [
            { label: 'Framework recipes', link: '/frameworks/' },
            { label: 'Edge & serverless', link: '/frameworks/edge/' },
          ],
        },
        {
          label: 'Deployment',
          items: [
            { label: 'Deploy the service', link: '/deployment/service/' },
            { label: 'Self-hosting with Docker', link: '/deployment/docker/' },
            {
              label: 'Server configuration',
              link: '/deployment/server-config/',
            },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'API reference', link: '/api-reference/' },
            { label: 'CLI reference', link: '/reference/cli/' },
            { label: 'HTTP API', link: '/reference/http-api/' },
          ],
        },
      ],
    }),
  ],

  // Prerender in Node at build time: the workerd prerender runtime pulls in
  // satteri's browser build (missing optional wasm package) and expressive-code's
  // postcss CJS `require("path")`.
  adapter: cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' }),
});
