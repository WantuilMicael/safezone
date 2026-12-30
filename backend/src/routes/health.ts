import type { FastifyInstance } from 'fastify';

const statusSchema = {
  type: 'object',
  properties: { status: { type: 'string' } },
  required: ['status'],
} as const;

export default async function healthRoutes(app: FastifyInstance) {
  // Health checks run all the time, so they do not count towards the limit
  const config = { rateLimit: false as const };

  app.get(
    '/health',
    { config, schema: { response: { 200: statusSchema } } },
    async () => ({ status: 'ok' })
  );

  app.get(
    '/health/ready',
    { config, schema: { response: { 200: statusSchema, 503: statusSchema } } },
    async (request, reply) => {
      try {
        await app.prisma.$queryRaw`SELECT 1`;
        return { status: 'ok' };
      } catch (error) {
        request.log.error(error, 'Database is unavailable');
        return reply.status(503).send({ status: 'unavailable' });
      }
    }
  );
}
