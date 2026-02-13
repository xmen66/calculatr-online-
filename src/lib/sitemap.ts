import { CALCULATORS } from './calculators';
import { BLOGS } from './blogs';

export function generateSitemap() {
  const baseUrl = 'https://online-calculatr.vercel.app';
  const staticPages = ['', '/blog', '/about', '/disclaimer', '/privacy', '/terms'];
  const calcPages = CALCULATORS.map(c => `/calculators/${c.slug}`);
  const blogPages = BLOGS.map(b => `/blog/${b.slug}`);
  
  const allPages = [...staticPages, ...calcPages, ...blogPages];
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allPages.map(page => `
  <url>
    <loc>${baseUrl}${page}</loc>
    <changefreq>weekly</changefreq>
    <priority>${page === '' ? '1.0' : '0.8'}</priority>
  </url>`).join('')}
</urlset>`;
}
