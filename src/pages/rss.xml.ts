import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  const reviews = await getCollection('reviews', ({ data }) => !data.draft);
  const news = await getCollection('news', ({ data }) => !data.draft);

  const items = [
    ...reviews.map((r) => ({
      title: r.data.title,
      description: r.data.description,
      pubDate: new Date(r.data.publishedAt),
      link: `/reviews/${r.id}/`
    })),
    ...articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: new Date(a.data.publishedAt),
      link: a.data.canonicalPath ?? `/guides/${a.id}/`
    })),
    ...news.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: new Date(n.data.publishedAt),
      link: `/news/${n.id}/`
    }))
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: '机场圈 | AIRPORT CIRCLE',
    description: '中文机场消费决策与品牌发现平台 — 最新品牌评测、套餐分析、客户端百科与行业情报。',
    site: context.site ?? 'https://jichangquan.homes',
    items,
    customData: '<language>zh-cn</language>'
  });
}
