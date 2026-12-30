import { request } from './api';

export interface NewsItem {
  slug: string;
  category: string;
  title: string;
  summary: string;
  /** Paragraphs separated by a blank line. */
  content: string;
  imageUrl: string;
  imageAlt: string;
  /** Date without time, such as "2026-01-31". */
  publishedAt: string;
}

/** Returns the news from the most recent to the oldest. */
export async function getNews(limit?: number): Promise<NewsItem[]> {
  const { news } = await request<{ news: NewsItem[] }>(
    limit ? `/news?limit=${limit}` : '/news'
  );
  return news;
}
