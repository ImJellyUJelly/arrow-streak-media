import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import react from '@vitejs/plugin-react-swc';
import { componentTagger } from 'lovable-tagger';
import { build, defineConfig } from 'vite';
import { canonicalPath, getPageMetadata, pageMetadata, previewImageUrl, siteUrl, type PagePath } from './src/lib/page-metadata';

const seoBlock = /<!-- page-seo:start -->[\s\S]*?<!-- page-seo:end -->/;

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderHead(html: string, pathname: string) {
  const metadata = getPageMetadata(pathname);
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  const canonical = metadata.canonicalUrl ?? '';

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${metadata.robots}" />`,
    ...(canonical ? [`<link rel="canonical" href="${canonical}" />`] : []),
    `<meta property="og:title" content="${title}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${previewImageUrl}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${previewImageUrl}" />`,
  ];

  return html.replace(seoBlock, () => tags.join('\n    '));
}

// A production build emits physical HTML entry points for the GitHub Pages routes.
export default defineConfig(({ command, mode, isSsrBuild }) => ({
  base: '/',
  server: { host: '::', port: 8080, hmr: { overlay: false } },
  plugins: [
    react(),
    command === 'serve' && mode === 'development' && componentTagger(),
    !isSsrBuild && {
      name: 'github-pages-prerender',
      transformIndexHtml(html: string) {
        return command === 'serve' ? renderHead(html, '/') : html;
      },
      async writeBundle({ dir }: { dir?: string }) {
        if (!dir) return;

        const html = await readFile(path.join(dir, 'index.html'), 'utf8');
        const root = '<div id="root"></div>';
        if (!seoBlock.test(html) || !html.includes(root)) {
          throw new Error('The HTML template is missing its SEO block or app root.');
        }

        // Keep the temporary ESM bundle under the project so Node resolves its dependencies.
        const serverDir = await mkdtemp(path.join(__dirname, '.prerender-'));
        try {
          await build({
            mode,
            build: {
              ssr: 'src/entry-server.tsx',
              outDir: serverDir,
              copyPublicDir: false,
              rollupOptions: { output: { entryFileNames: 'entry-server.js' } },
            },
          });
          const { renderPage }: { renderPage: (pathname: string) => string } = await import(
            pathToFileURL(path.join(serverDir, 'entry-server.js')).href
          );
          const render = (pathname: string) => renderHead(html, pathname).replace(
            root, () => `<div id="root">${renderPage(pathname)}</div>`,
          );

          const routes = Object.keys(pageMetadata) as PagePath[];
          for (const route of routes) {
            const folder = path.join(dir, route.slice(1));
            await mkdir(folder, { recursive: true });
            await writeFile(path.join(folder, 'index.html'), render(canonicalPath(route)));
          }
          await writeFile(path.join(dir, '404.html'), render('/404.html'));

          const urls = routes.map((route) => `  <url><loc>${siteUrl}${canonicalPath(route)}</loc></url>`);
          await writeFile(path.join(dir, 'sitemap.xml'), [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...urls,
            '</urlset>',
            '',
          ].join('\n'));
        } finally {
          await rm(serverDir, { recursive: true, force: true });
        }
      },
    },
  ].filter(Boolean),
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
    dedupe: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
  },
}));
