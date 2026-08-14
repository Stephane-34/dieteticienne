import type { APIRoute } from 'astro';
import { sanityClient } from 'sanity:client';
import { sitemapPostsQuery } from '../lib/sanity.queries';

const SITE = 'https://www.consultation-dieteticienne.com';

const STATIC_ROUTES: { path: string; changefreq: string; priority: number }[] = [
  { path: '/', changefreq: 'monthly', priority: 1.0 },
  { path: '/consultations', changefreq: 'monthly', priority: 0.9 },
  { path: '/mon-approche', changefreq: 'monthly', priority: 0.8 },
  { path: '/qui-suis-je', changefreq: 'monthly', priority: 0.8 },
  { path: '/honoraires', changefreq: 'monthly', priority: 0.9 },
  { path: '/prevention', changefreq: 'monthly', priority: 0.7 },
  { path: '/contact', changefreq: 'yearly', priority: 0.7 },
  { path: '/blog', changefreq: 'weekly', priority: 0.8 },
];

interface SitemapPost {
  slug: string;
  _updatedAt?: string;
  publishedAt?: string;
}

export const GET: APIRoute = async () => {
  const posts: SitemapPost[] = await sanityClient.fetch(sitemapPostsQuery).catch(() => []);
  const today = new Date().toISOString().split('T')[0];

  const urls = [
    ...STATIC_ROUTES.map(
      (r) => `  <url>
    <loc>${SITE}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
    ),
    ...posts.map((p) => {
      const lastmod = (p._updatedAt ?? p.publishedAt ?? today).split('T')[0];
      return `  <url>
    <loc>${SITE}/blog/${p.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.6</priority>
  </url>`;
    }),
  ].join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
