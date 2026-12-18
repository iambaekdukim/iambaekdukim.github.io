import { livePosts } from '../lib';
import { SITE } from '../config';
export async function GET() {
  const posts = await livePosts();
  const urls = [`${SITE.url}/`, `${SITE.url}/about/`, ...posts.map(p => `${SITE.url}/${p.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
