import { preview } from 'vite';
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert.equal(locations.length, 127);
const titles = new Set();
for (const url of locations) {
  const html = readFileSync(
    'dist' + new URL(url).pathname.replace(/\/$/, '') + '/index.html',
    'utf8',
  );
  assert(html.includes('rel="canonical" href="' + url + '"'));
  assert(html.includes('property="og:url" content="' + url + '"'));
  const data = JSON.parse(
    html.match(/<script[^>]*type="application\/ld\+json">([^<]+)<\/script>/)[1],
  );
  assert.equal(data.url, url);
  const title = html.match(/<title>([^<]+)<\/title>/)[1];
  assert(!titles.has(title));
  titles.add(title);
}
console.log('Checked static routes:', titles.size);
// The local preview proxies the default same-origin API to the development server.
const server = await preview({
  preview: {
    host: 'localhost',
    port: 4173,
    strictPort: true,
    proxy: {
      '/graphql': {
        target: 'http://localhost:' + Number(process.env.E2E_API_PORT || 4000),
        headers: { origin: 'http://localhost:' + Number(process.env.E2E_WEB_PORT || 5173) },
      },
    },
  },
});
try {
  const browser = await chromium.launch();
  try {
    for (const path of ['/', '/destinations/japan/kyoto']) {
      for (let trial = 0; trial < 3; trial++) {
        const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
        await page.route('https://**/*', (r) => r.abort());
        const response = await page.goto('http://localhost:4173' + path);
        assert(response.headers()['content-security-policy']);
        await page
          .locator(path === '/' ? 'a[aria-label="Explore Japan"]' : '#food li')
          .first()
          .waitFor();
        await page.waitForLoadState('networkidle');
        console.log(
          path,
          await page.evaluate(() => ({
            fcp: Math.round(
              performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? -1,
            ),
            dom: Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd),
            js: performance
              .getEntriesByType('resource')
              .filter((r) => r.name.endsWith('.js'))
              .reduce((n, r) => n + r.encodedBodySize, 0),
          })),
        );
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
} finally {
  await server.close();
}
