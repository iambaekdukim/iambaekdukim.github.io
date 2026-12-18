import { getCollection } from 'astro:content';
// 예약 글: date 가 빌드 시각보다 미래면 숨긴다(매일 자동 재빌드로 공개됨).
export async function livePosts() {
  const now = Date.now();
  return (await getCollection('posts'))
    .filter(p => !p.data.draft && p.data.date.getTime() <= now)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export const fmt = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'Asia/Seoul' });
export const minutes = (html: string) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 230));
