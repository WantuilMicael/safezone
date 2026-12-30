import type { FastifyInstance } from 'fastify';

import { OccurrenceStatus } from '../generated/prisma/client.js';
import {
  listForModeration,
  setOccurrenceStatus,
} from '../services/occurrence.js';
import { findSessionUser, SESSION_COOKIE } from '../services/session.js';

const MAX_LISTED = 50;

interface Decision {
  /** The status the moderator saw when making the decision. */
  currentStatus: OccurrenceStatus;
  status: 'APPROVED' | 'REJECTED';
}

const statusSchema = { type: 'string', enum: Object.keys(OccurrenceStatus) };

const listQuerySchema = {
  type: 'object',
  properties: { status: { ...statusSchema, default: 'PENDING' } },
};

const listResponseSchema = {
  type: 'object',
  properties: {
    total: { type: 'integer' },
    occurrences: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          type: { type: 'string' },
          description: { type: 'string', nullable: true },
          neighborhood: { type: 'string' },
          city: { type: 'string' },
          latitude: { type: 'number' },
          longitude: { type: 'number' },
          createdAt: { type: 'string' },
        },
      },
    },
  },
};

const paramsSchema = {
  type: 'object',
  properties: { id: { type: 'string', format: 'uuid' } },
  required: ['id'],
};

const decisionSchema = {
  type: 'object',
  properties: {
    currentStatus: statusSchema,
    status: { type: 'string', enum: ['APPROVED', 'REJECTED'] },
  },
  required: ['currentStatus', 'status'],
};

export default async function moderationRoutes(app: FastifyInstance) {
  // Counted apart from the global limit, which a moderator with many
  // occurrences to review would reach
  const config = { rateLimit: { max: 300, timeWindow: '1 minute' } };

  // Applies to every route in this file. The permission is read from the
  // database each time, so removing it takes effect immediately. It runs after
  // the rate limit, which acts in "onRequest", so that it also counts the
  // requests refused here
  app.addHook('preParsing', async (request, reply) => {
    const token = request.cookies[SESSION_COOKIE];
    const user = token ? await findSessionUser(app.prisma, token) : null;

    reply.header('Cache-Control', 'no-store');

    if (!user) {
      return reply.status(401).send({
        statusCode: 401,
        message: 'Sua sessão terminou. Entre novamente.',
      });
    }

    if (!user.isModerator) {
      return reply.status(403).send({
        statusCode: 403,
        message: 'Acesso restrito a moderadores.',
      });
    }
  });

  app.get<{ Querystring: { status: OccurrenceStatus } }>(
    '/occurrences',
    {
      config,
      schema: {
        querystring: listQuerySchema,
        response: { 200: listResponseSchema },
      },
    },
    async (request) =>
      listForModeration(app.prisma, request.query.status, MAX_LISTED)
  );

  app.patch<{ Params: { id: string }; Body: Decision }>(
    '/occurrences/:id',
    { config, schema: { params: paramsSchema, body: decisionSchema } },
    async (request, reply) => {
      const { currentStatus, status } = request.body;
      const isUpdated = await setOccurrenceStatus(
        app.prisma,
        request.params.id,
        status,
        currentStatus
      );

      if (!isUpdated) {
        return reply.status(409).send({
          statusCode: 409,
          message: 'Esta ocorrência já foi analisada por outra pessoa.',
        });
      }

      return reply.status(204).send();
    }
  );
}
