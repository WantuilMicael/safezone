import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { parseNews, publishNews, removeNews } from '../src/services/news.js';
import { createTestApp, send } from './helpers.js';

const NEWS = {
  slug: 'noticia-de-teste',
  category: 'Teste',
  title: 'Notícia de teste',
  summary: 'Resumo',
  content: 'Primeiro parágrafo.\n\nSegundo parágrafo.',
  imageUrl: '/images/news-law.webp',
  imageAlt: 'Imagem de teste',
  publishedAt: '2026-01-31',
};

let app: FastifyInstance;

beforeAll(async () => {
  app = await createTestApp();
});
afterAll(() => app.close());

const list = async (query = '') =>
  (await send(app, { url: `/api/news${query}` })).json().news;

describe('news', () => {
  it('publishes, updates and removes', async () => {
    const initialCount = (await list()).length;

    await publishNews(app.prisma, parseNews(NEWS));
    expect((await list())[0]).toStrictEqual(NEWS);

    await publishNews(app.prisma, parseNews({ ...NEWS, title: 'Corrigida' }));
    expect((await list())[0].title).toBe('Corrigida');
    expect(await list()).toHaveLength(initialCount + 1);

    expect(await removeNews(app.prisma, NEWS.slug)).toBe(true);
    expect(await removeNews(app.prisma, NEWS.slug)).toBe(false);
    expect(await list()).toHaveLength(initialCount);
  });

  it('limits the list', async () => {
    expect(await list('?limit=1')).toHaveLength(1);

    const response = await send(app, { url: '/api/news?limit=51' });
    expect(response.statusCode).toBe(400);
  });
});

describe('news file', () => {
  it.each([
    ['title', ' '],
    ['title', 'x'.repeat(201)],
    ['slug', 'Com Espaço'],
    ['imageUrl', 'https://example.com/image.png'],
    ['publishedAt', '2026-02-31'],
  ])('rejects an invalid %s', (field, value) => {
    expect(() => parseNews({ ...NEWS, [field]: value })).toThrow(field);
  });
});
