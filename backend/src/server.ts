import { buildApp } from './app.js';
import { env } from './config/env.js';

const app = await buildApp();

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, async () => {
    await app.close();
    process.exit(0);
  });
}

try {
  await app.listen({ host: '0.0.0.0', port: env.port });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
