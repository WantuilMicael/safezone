import type { News, PrismaClient } from '../generated/prisma/client.js';

export interface NewsInput {
  slug: string;
  category: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  imageAlt: string;
  publishedAt: string;
}

// Same limits as the columns in the database
const MAX_LENGTHS: Record<keyof NewsInput, number> = {
  slug: 160,
  category: 60,
  title: 200,
  summary: 500,
  content: 20000,
  imageUrl: 500,
  imageAlt: 200,
  publishedAt: 10,
};

function toResponse(news: News) {
  return {
    slug: news.slug,
    category: news.category,
    title: news.title,
    summary: news.summary,
    content: news.content,
    imageUrl: news.imageUrl,
    imageAlt: news.imageAlt,
    publishedAt: toIsoDate(news.publishedAt),
  };
}

function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function isValidDate(value: string): boolean {
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && toIsoDate(date) === value;
}

/** Checks the data of a news file. Throws an error that explains the problem. */
export function parseNews(data: unknown): NewsInput {
  if (typeof data !== 'object' || data === null) {
    throw new Error('O arquivo deve conter um objeto JSON.');
  }

  const fields = data as Record<string, unknown>;
  const news = {} as NewsInput;

  for (const name of Object.keys(MAX_LENGTHS) as (keyof NewsInput)[]) {
    const value = fields[name];

    if (typeof value !== 'string' || !value.trim()) {
      throw new Error(`O campo "${name}" é obrigatório.`);
    }

    if (value.trim().length > MAX_LENGTHS[name]) {
      throw new Error(
        `O campo "${name}" aceita até ${MAX_LENGTHS[name]} caracteres.`
      );
    }

    news[name] = value.trim();
  }

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(news.slug)) {
    throw new Error(
      'O campo "slug" aceita somente letras minúsculas sem acento, números e hífens.'
    );
  }

  if (!/^\/images\/[\w.-]+$/.test(news.imageUrl)) {
    throw new Error('O campo "imageUrl" deve ser como "/images/arquivo.webp".');
  }

  if (!isValidDate(news.publishedAt)) {
    throw new Error(
      'O campo "publishedAt" deve ser uma data como "2026-01-31".'
    );
  }

  return news;
}

export async function listNews(prisma: PrismaClient, limit: number) {
  const news = await prisma.news.findMany({
    orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
    take: limit,
  });

  return news.map(toResponse);
}

/** Creates the news or, when the slug already exists, replaces it. */
export async function publishNews(prisma: PrismaClient, input: NewsInput) {
  const data = {
    ...input,
    publishedAt: new Date(`${input.publishedAt}T00:00:00Z`),
  };

  await prisma.news.upsert({
    where: { slug: input.slug },
    create: data,
    update: data,
  });
}

export async function removeNews(
  prisma: PrismaClient,
  slug: string
): Promise<boolean> {
  const { count } = await prisma.news.deleteMany({ where: { slug } });
  return count > 0;
}
