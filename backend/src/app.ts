import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import Fastify from 'fastify';

import { env } from './config/env.js';
import errorHandlerPlugin from './plugins/error-handler.js';
import prismaPlugin from './plugins/prisma.js';
import healthRoutes from './routes/health.js';

export async function buildApp() {
  const app = Fastify({
    logger: {
      level: env.logLevel,
      serializers: {
        // The IP address is left out of the logs to keep reports anonymous
        req: ({ method, url }) => ({ method, url }),
      },
    },
    // The web server reaches the API through the private Docker network
    trustProxy: 'uniquelocal',
  });

  await app.register(errorHandlerPlugin);
  await app.register(helmet);
  await app.register(rateLimit, { max: 100, timeWindow: '1 minute' });
  await app.register(prismaPlugin);

  await app.register(healthRoutes, { prefix: '/api' });

  return app;
}
