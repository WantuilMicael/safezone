import cookie from '@fastify/cookie';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import Fastify from 'fastify';

import { env } from './config/env.js';
import errorHandlerPlugin from './plugins/error-handler.js';
import nullCharactersPlugin from './plugins/null-characters.js';
import prismaPlugin from './plugins/prisma.js';
import authRoutes from './routes/auth.js';
import contactRoutes from './routes/contact.js';
import healthRoutes from './routes/health.js';
import moderationRoutes from './routes/moderation.js';
import newsRoutes from './routes/news.js';
import occurrenceRoutes from './routes/occurrences.js';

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
  await app.register(nullCharactersPlugin);
  await app.register(helmet);
  await app.register(cookie);
  await app.register(rateLimit, { max: 100, timeWindow: '1 minute' });
  await app.register(prismaPlugin);

  await app.register(healthRoutes, { prefix: '/api' });
  await app.register(authRoutes, { prefix: '/api/auth' });
  await app.register(occurrenceRoutes, { prefix: '/api' });
  await app.register(moderationRoutes, { prefix: '/api/moderation' });
  await app.register(newsRoutes, { prefix: '/api' });
  await app.register(contactRoutes, { prefix: '/api' });

  return app;
}
