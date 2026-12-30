import { PrismaPg } from '@prisma/adapter-pg';
import fp from 'fastify-plugin';

import { env } from '../config/env.js';
import { PrismaClient } from '../generated/prisma/client.js';

declare module 'fastify' {
  interface FastifyInstance {
    prisma: PrismaClient;
  }
}

export default fp(async (app) => {
  const adapter = new PrismaPg({
    connectionString: env.databaseUrl,
    connectionTimeoutMillis: 5000,
  });
  const prisma = new PrismaClient({ adapter });

  app.decorate('prisma', prisma);
  app.addHook('onClose', async () => {
    await prisma.$disconnect();
  });
});
