import type { FastifyInstance } from 'fastify';

import { OccurrenceType } from '../generated/prisma/client.js';
import {
  createOccurrence,
  getStatistics,
  listOccurrences,
  type NewOccurrence,
} from '../services/occurrence.js';

const createSchema = {
  type: 'object',
  properties: {
    type: { type: 'string', enum: Object.keys(OccurrenceType) },
    description: { type: 'string', maxLength: 2000 },
    zipCode: { type: 'string', pattern: '^\\d{5}-?\\d{3}$' },
    address: { type: 'string', pattern: '\\S', maxLength: 200 },
    neighborhood: { type: 'string', pattern: '\\S', maxLength: 120 },
    city: { type: 'string', pattern: '\\S', maxLength: 120 },
    state: { type: 'string', pattern: '\\S', maxLength: 60 },
    // Rectangle around the state of Rio de Janeiro
    latitude: { type: 'number', minimum: -23.4, maximum: -20.7 },
    longitude: { type: 'number', minimum: -44.9, maximum: -40.9 },
  },
  required: [
    'type',
    'address',
    'neighborhood',
    'city',
    'state',
    'latitude',
    'longitude',
  ],
};

const occurrenceSchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    type: { type: 'string' },
    neighborhood: { type: 'string' },
    city: { type: 'string' },
    latitude: { type: 'number' },
    longitude: { type: 'number' },
    createdAt: { type: 'string' },
  },
};

const createResponseSchema = {
  type: 'object',
  properties: { occurrence: occurrenceSchema },
};

const listResponseSchema = {
  type: 'object',
  properties: { occurrences: { type: 'array', items: occurrenceSchema } },
};

const statisticsResponseSchema = {
  type: 'object',
  properties: {
    year: { type: 'integer' },
    totalOccurrences: { type: 'integer' },
  },
};

export default async function occurrenceRoutes(app: FastifyInstance) {
  app.get(
    '/occurrences',
    { schema: { response: { 200: listResponseSchema } } },
    async () => ({ occurrences: await listOccurrences(app.prisma) })
  );

  // The session is ignored on purpose: reports are never linked to an account
  app.post<{ Body: NewOccurrence }>(
    '/occurrences',
    {
      config: { rateLimit: { max: 5, timeWindow: '1 minute' } },
      schema: { body: createSchema, response: { 201: createResponseSchema } },
    },
    async (request, reply) => {
      const occurrence = await createOccurrence(app.prisma, request.body);

      return reply.status(201).send({ occurrence });
    }
  );

  app.get(
    '/statistics',
    { schema: { response: { 200: statisticsResponseSchema } } },
    async () => getStatistics(app.prisma)
  );
}
