import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { homePage } from './src/pages/home.mjs';
import { aboutPage } from './src/pages/about.mjs';
import { businessPage, businessDetailPage } from './src/pages/business.mjs';
import { pricingPage } from './src/pages/pricing.mjs';
import { portfolioPage } from './src/pages/portfolio.mjs';
import { processPage } from './src/pages/process.mjs';
import { contactPage } from './src/pages/contact.mjs';
import { privacyPage } from './src/pages/privacy.mjs';
import { notFoundPage } from './src/pages/notfound.mjs';
import { businesses, site } from './src/data.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(root, 'src/assets'), path.join(dist, 'assets'), { recursive: true });

const pages = [
  { path: '/', file: 'index.html', html: homePage() },
  { path: '/about/', file: 'about/index.html', html: aboutPage() },
  { path: '/business/', file: 'business/index.html', html: businessPage() },
  ...businesses.map((b) => ({
    path: `/business/${b.slug}/`,
    file: `business/${b.slug}/index.html`,
    html: businessDetailPage(b),
  })),
  { path: '/pricing/', file: 'pricing/index.html', html: pricingPage() },
  { path: '/portfolio/', file: 'portfolio/index.html', html: portfolioPage() },
  { path: '/process/', file: 'process/index.html', html: processPage() },
  { path: '/contact/', file: 'contact/index.html', html: contactPage() },
  { path: '/privacy/', file: 'privacy/index.html', html: privacyPage() },
  { path: '/404', file: '404.html', noindex: true, html: notFoundPage() },
];

for (const page of pages) {
  const outFile = path.join(dist, page.file);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, page.html);
  console.log('✓', page.path);
}

// favicon
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect width="120" height="120" rx="26" fill="#142d27"/>
  <g fill="#c9f0a3" transform="translate(18 18) scale(0.7)">
    <rect x="17" y="28" width="53" height="35" rx="1.5" transform="rotate(-24 43.5 45.5)"/>
    <path d="M71 15a31 31 0 0 1 31 31H71V15Z"/>
    <circle cx="78" cy="80" r="28"/>
  </g>
</svg>`;
fs.writeFileSync(path.join(dist, 'assets/img/favicon.svg'), favicon);

// robots.txt & sitemap.xml (site.url 이 설정된 경우에만 sitemap 생성)
const baseUrl = (site.url || '').replace(/\/$/, '');
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n${baseUrl ? `\nSitemap: ${baseUrl}/sitemap.xml\n` : ''}`
);
if (baseUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages
    .filter((p) => !p.noindex)
    .map((p) => `  <url><loc>${baseUrl}${p.path}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
}

console.log(`\nBuilt ${pages.length} pages → ${dist}${baseUrl ? ' (+ sitemap.xml)' : ' (site.url 미설정 → sitemap.xml 생략)'}`);
