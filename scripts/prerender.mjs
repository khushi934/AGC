import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TRANSLATIONS } from '../src/data/translations.js';
import { BUSINESS_CONFIG } from '../src/data/config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

const ROUTES = [
  { basePath: '/', seoKey: 'home' },
  { basePath: '/about', seoKey: 'about' },
  { basePath: '/services', seoKey: 'services' },
  { basePath: '/truck-categories', seoKey: 'truckCategories' },
  { basePath: '/find-a-truck', seoKey: 'findTruck' },
  { basePath: '/contact', seoKey: 'contact' },
  { basePath: '/privacy-policy', seoKey: 'privacy' },
  { basePath: '/terms-and-conditions', seoKey: 'terms' },
];

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildHtml(template, { lang, basePath, title, description }) {
  const enUrl = `${BUSINESS_CONFIG.siteUrl}${basePath}`;
  const hiPath = basePath === '/' ? '/hi' : `/hi${basePath}`;
  const hiUrl = `${BUSINESS_CONFIG.siteUrl}${hiPath}`;
  const canonicalUrl = lang === 'hi' ? hiUrl : enUrl;

  let html = template;
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${lang}">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonicalUrl}" />\n    <link rel="alternate" hreflang="en" href="${enUrl}" />\n    <link rel="alternate" hreflang="hi" href="${hiUrl}" />\n    <link rel="alternate" hreflang="x-default" href="${enUrl}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:locale" content="[^"]*"\s*\/?>/,
    `<meta property="og:locale" content="${lang === 'hi' ? 'hi_IN' : 'en_IN'}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  return html;
}

const template = fs.readFileSync(templatePath, 'utf8');

for (const route of ROUTES) {
  for (const lang of ['en', 'hi']) {
    const seo = TRANSLATIONS[lang].seo[route.seoKey];
    const html = buildHtml(template, {
      lang,
      basePath: route.basePath,
      title: seo.title,
      description: seo.description,
    });

    const routePath =
      lang === 'en'
        ? route.basePath
        : route.basePath === '/'
          ? '/hi'
          : `/hi${route.basePath}`;

    if (routePath === '/') {
      fs.writeFileSync(templatePath, html, 'utf8');
    } else {
      const targetDir = path.join(distDir, routePath.slice(1));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
    }
  }
}

console.log('Prerendered SEO metadata for all English and Hindi routes.');
