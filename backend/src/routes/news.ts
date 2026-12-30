import type { FastifyInstance } from 'fastify';

import { listNews } from '../services/news.js';

const querySchema = {
  type: 'object',
  properties: {
    limit: { type: 'integer', minimum: 1, maximum: 50, default: 50 },
  },
};

const responseSchema = {
  type: 'object',
  properties: {
    news: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          slug: { type: 'string' },
          category: { type: 'string' },
          title: { type: 'string' },
          summary: { type: 'string' },
          content: { type: 'string' },
          imageUrl: { type: 'string' },
          imageAlt: { type: 'string' },
          publishedAt: { type: 'string' },
        },
      },
    },
  },
};

export default async function newsRoutes(app: FastifyInstance) {
  app.get<{ Querystring: { limit: number } }>(
    '/news',
    { schema: { querystring: querySchema, response: { 200: responseSchema } } },
    async (request) => ({
      news: await listNews(app.prisma, request.query.limit),
    })
  );
}
