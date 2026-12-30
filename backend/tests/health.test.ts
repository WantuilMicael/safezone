import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import { createTestApp, send } from './helpers.js';

let app: FastifyInstance;

beforeAll(async () => {
  app = await createTestApp();
  app.get('/test/error', async () => {
    throw new Error('internal detail');
  });
});
afterAll(() => app.close());

describe('health', () => {
  it('answers when the API and the database are available', async () => {
    for (const url of ['/api/health', '/api/health/ready']) {
      const response = await send(app, { url });
      expect(response.statusCode).toBe(200);
    }
  });

  it('answers 503 when the database is unavailable', async () => {
    const query = vi
      .spyOn(app.prisma, '$queryRaw')
      .mockRejectedValueOnce(new Error('offline'));
    const response = await send(app, { url: '/api/health/ready' });

    expect(response.statusCode).toBe(503);
    query.mockRestore();
  });
});

describe('errors', () => {
  it('answers 404 for unknown routes', async () => {
    const response = await send(app, { url: '/api/unknown' });

    expect(response.statusCode).toBe(404);
    expect(response.json().message).toBe('Recurso não encontrado.');
  });

  it('does not reveal internal details', async () => {
    const response = await send(app, { url: '/test/error' });

    expect(response.statusCode).toBe(500);
    expect(response.body).not.toContain('internal detail');
  });

  it('refuses the null character, which the database does not store', async () => {
    const contact = { name: 'Ana', email: 'ana@example.com', message: 'Oi' };
    const requests = [
      { url: '/api/contact', payload: { ...contact, message: 'a\0b' } },
      {
        url: '/api/auth/register',
        payload: {
          name: 'A\0',
          email: 'ana@example.com',
          password: '12345678',
        },
      },
      {
        url: '/api/occurrences',
        payload: {
          type: 'THEFT',
          description: 'a\0b',
          address: 'Rua A',
          neighborhood: 'Centro',
          city: 'São Gonçalo',
          state: 'Rio de Janeiro',
          latitude: -22.8,
          longitude: -43,
        },
      },
    ];

    for (const request of requests) {
      const response = await send(app, { method: 'POST', ...request });
      expect(response.statusCode, request.url).toBe(400);
    }
  });

  it('limits the requests of each IP address', async () => {
    const statusCodes: number[] = [];

    for (let i = 0; i < 101; i++) {
      const response = await send(app, {
        // The readiness check uses the database, so it is limited too
        url: i % 2 ? '/api/auth/me' : '/api/health/ready',
        remoteAddress: '198.51.100.1',
      });
      statusCodes.push(response.statusCode);
    }

    expect(statusCodes.filter((code) => code === 429)).toHaveLength(1);
  });
});
