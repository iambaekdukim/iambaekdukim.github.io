import { SITE } from '../config';
export function GET() {
  const body = SITE.INDEX ? `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n` : `User-agent: *\nDisallow: /\n`;
  return new Response(body);
}
