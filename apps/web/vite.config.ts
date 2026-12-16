import path from 'node:path';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { metadata, routes, siteOrigin, tags } from './src/seo';
const envDir = path.resolve(import.meta.dirname, '../..');
const headers = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};
const escape = (s: string) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, envDir, 'VITE_');
  const origin = siteOrigin(env.VITE_SITE_URL || 'http://localhost:4173');
  const api = new URL(env.VITE_GRAPHQL_URL || '/graphql', origin);
  if (
    !['http:', 'https:'].includes(api.protocol) ||
    api.username ||
    api.password ||
    api.search ||
    api.hash ||
    (origin.startsWith('https:') && api.protocol !== 'https:')
  )
    throw new Error('Invalid public GraphQL endpoint');
  const productionHeaders = {
    ...headers,
    'Content-Security-Policy':
      "default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://tile.openstreetmap.org; connect-src 'self' " +
      api.origin,
  };
  return {
    envDir,
    server: { headers },
    preview: { headers: productionHeaders },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'destination-previews',
        apply: 'build',
        writeBundle({ dir }) {
          if (!dir) throw new Error('Missing output directory');
          const template = readFileSync(path.join(dir, 'index.html'), 'utf8');
          for (const route of routes) {
            const m = metadata(route, origin);
            const head = [
              '<title>' + escape(m.title) + '</title>',
              '<meta name="description" content="' + escape(m.description) + '">',
              '<link rel="canonical" href="' + escape(m.canonical) + '">',
              ...Object.entries(tags(m)).map(
                ([key, value]) => '<meta property="' + key + '" content="' + escape(value) + '">',
              ),
              '<script id="structured" type="application/ld+json">' +
                JSON.stringify(m.structured).replaceAll('<', '\\u003c') +
                '</script>',
            ].join('\n');
            const children = routes.filter((p) => p.slice(0, p.lastIndexOf('/')) === route);
            const intro =
              '<main><h1>' +
              escape(m.heading) +
              '</h1><p>' +
              escape(m.description) +
              '</p>' +
              children
                .map((p) => '<a href="' + p + '">' + escape(metadata(p, origin).heading) + '</a> ')
                .join('') +
              '</main>';
            const folder = path.join(dir, route);
            mkdirSync(folder, { recursive: true });
            writeFileSync(
              path.join(folder, 'index.html'),
              template
                .replace('<title>GlobeTales</title>', head)
                .replace('<div id="root"></div>', '<div id="root">' + intro + '</div>'),
            );
          }
          writeFileSync(
            path.join(dir, 'sitemap.xml'),
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
              routes.map((p) => '<url><loc>' + origin + p + '</loc></url>').join('') +
              '</urlset>',
          );
          writeFileSync(
            path.join(dir, 'robots.txt'),
            'User-agent: *\nDisallow: /design-system\nSitemap: ' + origin + '/sitemap.xml\n',
          );
          writeFileSync(
            path.join(dir, '_headers'),
            '/*\n' +
              Object.entries(productionHeaders)
                .map(([k, v]) => '  ' + k + ': ' + v)
                .join('\n') +
              '\n',
          );
        },
      },
    ],
    resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  };
});
