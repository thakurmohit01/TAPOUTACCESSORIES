import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(rootDir, 'dist-server');
const publicDir = path.join(rootDir, 'public');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const serverEntryUrl = pathToFileURL(path.join(serverDir, 'entry-server.js')).href;
const { render, getPrerenderRoutes, SITE_URL } = await import(serverEntryUrl);

const routes = getPrerenderRoutes();

for (const route of routes) {
  const { html, head } = render(route);
  const normalizedHead = head.replace(/\bhrefLang=/g, 'hreflang=');
  const pageHtml = template
    .replace('<!--app-head-->', normalizedHead)
    .replace('<!--app-html-->', html);

  const outputPath =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, `${route.replace(/^\//, '')}.html`);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, pageHtml, 'utf-8');
}

// Generate XML sitemap with all public pages and products (excluding cart, checkout, wishlist)
const today = new Date().toISOString().split('T')[0];
const sitemapEntries = routes.map((route) => {
  const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
  const priority =
    route === '/'
      ? '1.0'
      : route.startsWith('/product/')
        ? '0.8'
        : route === '/about' || route === '/contact'
          ? '0.6'
          : '0.9';
  const changefreq = route.startsWith('/product/') ? 'weekly' : 'weekly';
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
});

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join('\n')}\n</urlset>\n`;

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

// Clean up temporary SSR build directory
fs.rmSync(serverDir, { recursive: true, force: true });

console.log(`Prerendered ${routes.length} routes and generated sitemap.xml (${routes.length} URLs).`);
