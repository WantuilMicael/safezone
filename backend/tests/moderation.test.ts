import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, beforeEach, expect, it } from 'vitest';

import { listModerators, setModerator } from '../src/services/moderator.js';
import { cleanDatabase, createTestApp, send } from './helpers.js';

const EMAIL = 'maria@example.com';
const LIST_URL = '/api/moderation/occurrences';

let app: FastifyInstance;
let cookies: Record<string, string>;

beforeAll(async () => {
  app = await createTestApp();
});
beforeEach(async () => {
  await cleanDatabase(app);
  const response = await send(app, {
    method: 'POST',
    url: '/api/auth/register',
    // The visitor must not be able to choose the permission
    payload: {
      name: 'Maria Teste',
      email: EMAIL,
      password: 'senha-de-teste',
      isModerator: true,
    },
  });
  cookies = { safezone_session: response.cookies[0]?.value ?? '' };
});
afterAll(() => app.close());

const createOccurrence = () =>
  app.prisma.occurrence.create({
    data: {
      type: 'THEFT',
      description: 'Relato',
      zipCode: '24445670',
      address: 'Rua Privada, 123',
      neighborhood: 'Tribobó',
      city: 'São Gonçalo',
      state: 'Rio de Janeiro',
      latitude: -22.858234,
      longitude: -43.029871,
    },
  });

const list = (query = '') => send(app, { url: LIST_URL + query, cookies });

const decide = (id: string, payload: object, options = { cookies }) =>
  send(app, { method: 'PATCH', url: `${LIST_URL}/${id}`, payload, ...options });

const APPROVAL = { currentStatus: 'PENDING', status: 'APPROVED' };

const getStatus = async (id: string) =>
  (await app.prisma.occurrence.findUniqueOrThrow({ where: { id } })).status;

it('blocks visitors and accounts without permission', async () => {
  const { id } = await createOccurrence();

  expect((await send(app, { url: LIST_URL })).statusCode).toBe(401);
  expect((await decide(id, APPROVAL, { cookies: {} })).statusCode).toBe(401);
  expect((await list()).statusCode).toBe(403);
  expect((await decide(id, APPROVAL)).statusCode).toBe(403);
  expect(await getStatus(id)).toBe('PENDING');
});

it('gives and removes the permission immediately', async () => {
  const getUser = async () =>
    (await send(app, { url: '/api/auth/me', cookies })).json().user;

  expect(await getUser()).toMatchObject({ isModerator: false });
  await setModerator(app.prisma, 'MARIA@example.com', true);
  expect(await getUser()).toMatchObject({ isModerator: true });
  expect(await listModerators(app.prisma)).toHaveLength(1);
  expect((await list()).statusCode).toBe(200);

  await setModerator(app.prisma, EMAIL, false);
  expect((await list()).statusCode).toBe(403);
  expect(await listModerators(app.prisma)).toHaveLength(0);
  expect(await setModerator(app.prisma, 'x@example.com', true)).toBeNull();
});

it('lists by status, without the private data', async () => {
  await setModerator(app.prisma, EMAIL, true);
  await createOccurrence();
  const response = await list();

  expect(response.headers['cache-control']).toBe('no-store');
  // toStrictEqual fails if any other field is returned
  expect(response.json()).toStrictEqual({
    total: 1,
    occurrences: [
      {
        id: expect.any(String),
        type: 'THEFT',
        description: 'Relato',
        neighborhood: 'Tribobó',
        city: 'São Gonçalo',
        latitude: -22.86,
        longitude: -43.03,
        createdAt: expect.any(String),
      },
    ],
  });
  expect((await list('?status=APPROVED')).json().total).toBe(0);
  expect((await list('?status=OTHER')).statusCode).toBe(400);
});

it('approves and rejects', async () => {
  await setModerator(app.prisma, EMAIL, true);
  const { id } = await createOccurrence();

  expect((await decide(id, APPROVAL)).statusCode).toBe(204);
  expect(await getStatus(id)).toBe('APPROVED');

  const rejection = { currentStatus: 'APPROVED', status: 'REJECTED' };
  expect((await decide(id, rejection)).statusCode).toBe(204);
  expect(await getStatus(id)).toBe('REJECTED');
});

it('does not undo the decision of another moderator by accident', async () => {
  await setModerator(app.prisma, EMAIL, true);
  const { id } = await createOccurrence();
  await decide(id, { currentStatus: 'PENDING', status: 'REJECTED' });

  expect((await decide(id, APPROVAL)).statusCode).toBe(409);
  expect(await getStatus(id)).toBe('REJECTED');
});

it.each([
  ['unknown status', { currentStatus: 'PENDING', status: 'PENDING' }],
  ['missing current status', { status: 'APPROVED' }],
])('rejects %s', async (_case, payload) => {
  await setModerator(app.prisma, EMAIL, true);
  const { id } = await createOccurrence();
  expect((await decide(id, payload)).statusCode).toBe(400);
});

it('lets a moderator work beyond the global limit', async () => {
  await setModerator(app.prisma, EMAIL, true);
  const responses = await Promise.all(
    Array.from({ length: 120 }, () =>
      send(app, { url: LIST_URL, cookies, remoteAddress: '198.51.100.9' })
    )
  );

  expect(responses.every(({ statusCode }) => statusCode === 200)).toBe(true);
});

it('rejects an invalid id', async () => {
  await setModerator(app.prisma, EMAIL, true);
  expect((await decide('abc', APPROVAL)).statusCode).toBe(400);
});

it('limits the requests that are refused too', async () => {
  const statusCodes: number[] = [];

  for (let i = 0; i < 301; i++) {
    const response = await send(app, {
      url: LIST_URL,
      cookies: { safezone_session: 'invalid' },
      remoteAddress: '198.51.100.2',
    });
    statusCodes.push(response.statusCode);
  }

  expect(statusCodes.filter((code) => code === 401)).toHaveLength(300);
  expect(statusCodes.at(-1)).toBe(429);
});
