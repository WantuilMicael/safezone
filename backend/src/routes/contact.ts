import type { FastifyInstance } from 'fastify';

import {
  createContactMessage,
  type NewContactMessage,
} from '../services/contact.js';

const bodySchema = {
  type: 'object',
  properties: {
    name: { type: 'string', pattern: '\\S', maxLength: 120 },
    email: { type: 'string', format: 'email', maxLength: 254 },
    phone: { type: 'string', pattern: '^\\(?\\d{2}\\)? ?\\d{4,5}-?\\d{4}$' },
    city: { type: 'string', maxLength: 120 },
    state: { type: 'string', maxLength: 60 },
    message: { type: 'string', pattern: '\\S', maxLength: 5000 },
  },
  required: ['name', 'email', 'message'],
};

export default async function contactRoutes(app: FastifyInstance) {
  app.post<{ Body: NewContactMessage }>(
    '/contact',
    {
      config: { rateLimit: { max: 5, timeWindow: '1 minute' } },
      schema: { body: bodySchema },
    },
    async (request, reply) => {
      await createContactMessage(app.prisma, request.body);

      return reply.status(204).send();
    }
  );
}
