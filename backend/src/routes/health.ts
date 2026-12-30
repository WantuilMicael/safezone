import type { FastifyInstance } from 'fastify';

const statusSchema = {
  type: 'object',
  properties: { status: { type: 'string' } },
  required: ['status'],
} as const;

export default async function healthRoutes(app: FastifyInstance) {
  app.get(
    '/health',
    {
      config: { rateLimit: false },
      schema: { response: { 200: statusSchema } },
    },
    async () => ({ status: 'ok' })
  );

  // Uses the database, so it counts towards the limit like the other routes
  app.get(
    '/health/ready',
    { schema: { response: { 200: statusSchema, 503: statusSchema } } },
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
