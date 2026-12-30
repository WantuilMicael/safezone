import type { FastifyInstance, InjectOptions } from 'fastify';

import { buildApp } from '../src/app.js';

let requestCount = 0;

export async function createTestApp(): Promise<FastifyInstance> {
  const database = new URL(process.env.DATABASE_URL ?? '').pathname;

  // The tests delete all the data
  if (!database.endsWith('_test')) {
    throw new Error('Os testes só podem usar um banco com final "_test".');
  }

  const app = await buildApp();
  await cleanDatabase(app);

  return app;
}

export async function cleanDatabase({ prisma }: FastifyInstance) {
  await prisma.$transaction([
    prisma.session.deleteMany(),
    prisma.user.deleteMany(),
    prisma.occurrence.deleteMany(),
    prisma.contactMessage.deleteMany(),
  ]);
}

/** Sends a request from a new IP address, so the rate limit is not reached. */
export function send(app: FastifyInstance, options: InjectOptions) {
  requestCount += 1;

  return app.inject({
    remoteAddress: `203.0.${Math.floor(requestCount / 250)}.${requestCount % 250}`,
    ...options,
  });
}
