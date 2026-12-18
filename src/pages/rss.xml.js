import rss from '@astrojs/rss';
import { livePosts } from '../lib';
import { SITE } from '../config';
export async function GET(context) {
  const posts = await livePosts();
  return rss({
    title: SITE.title, description: SITE.description, site: context.site,
    items: posts.slice(0, 50).map(p => ({ title: p.data.title, pubDate: p.data.date, description: p.data.excerpt, link: `/${p.id}/` })),
  });
}
