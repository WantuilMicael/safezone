import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, beforeEach, expect, it } from 'vitest';

import {
  listForModeration,
  setOccurrenceStatus,
} from '../src/services/occurrence.js';
import { cleanDatabase, createTestApp, send } from './helpers.js';

const OCCURRENCE = {
  type: 'THEFT',
  description: 'descrição privada',
  zipCode: '24445-670',
  address: 'Rua Privada, 123',
  neighborhood: ' Tribobó ',
  city: 'São Gonçalo',
  state: 'Rio de Janeiro',
  latitude: -22.858234,
  longitude: -43.029871,
};

const PUBLIC_DATA = {
  id: expect.any(String),
  type: 'THEFT',
  neighborhood: 'Tribobó',
  city: 'São Gonçalo',
  latitude: -22.86,
  longitude: -43.03,
  createdAt: expect.any(String),
};

let app: FastifyInstance;

beforeAll(async () => {
  app = await createTestApp();
});
beforeEach(() => cleanDatabase(app));
afterAll(() => app.close());

const report = (change = {}, options = {}) =>
  send(app, {
    method: 'POST',
    url: '/api/occurrences',
    payload: { ...OCCURRENCE, ...change },
    ...options,
  });

const approveAll = () =>
  app.prisma.occurrence.updateMany({ data: { status: 'APPROVED' } });

const getTotal = async () =>
  (await send(app, { url: '/api/statistics' })).json().totalOccurrences;

const list = async () =>
  (await send(app, { url: '/api/occurrences' })).json().occurrences;

it('publishes only the occurrences approved by a moderator', async () => {
  const response = await report();
  const { id } = await app.prisma.occurrence.findFirstOrThrow();

  expect(response.statusCode).toBe(204);
  expect(response.body).toBe('');
  expect(await list()).toHaveLength(0);
  expect(await getTotal()).toBe(0);

  expect(await setOccurrenceStatus(app.prisma, id, 'APPROVED')).toBe(true);
  expect(await list()).toHaveLength(1);
  expect(await getTotal()).toBe(1);

  expect(await setOccurrenceStatus(app.prisma, id, 'REJECTED')).toBe(true);
  expect(await list()).toHaveLength(0);
  expect(await getTotal()).toBe(0);
});

it('does not let the visitor choose the status', async () => {
  await report({ status: 'APPROVED' });
  expect(await list()).toHaveLength(0);
});

it('shows moderators the oldest first, without the private data', async () => {
  await report();
  await report({ type: 'MASS_ROBBERY' });
  const { occurrences, total } = await listForModeration(
    app.prisma,
    'PENDING',
    1
  );

  expect(total).toBe(2);
  // toStrictEqual fails if any other field is returned
  expect(occurrences).toStrictEqual([
    { ...PUBLIC_DATA, description: OCCURRENCE.description },
  ]);
});

it('answers when the occurrence to moderate does not exist', async () => {
  const id = '00000000-0000-4000-8000-000000000000';
  expect(await setOccurrenceStatus(app.prisma, id, 'APPROVED')).toBe(false);
});

it('publishes only the public data, with an approximate position', async () => {
  await report();
  await approveAll();

  // toStrictEqual fails if any other field is returned
  expect(await list()).toStrictEqual([PUBLIC_DATA]);
});

it('stores the complete data', async () => {
  await report();
  const stored = await app.prisma.occurrence.findFirstOrThrow();

  expect(stored).toMatchObject({
    address: OCCURRENCE.address,
    zipCode: '24445670',
    description: OCCURRENCE.description,
  });
  expect(Number(stored.latitude)).toBe(OCCURRENCE.latitude);
});

it('never stores who made the report', async () => {
  const account = await send(app, {
    method: 'POST',
    url: '/api/auth/register',
    payload: {
      name: 'Maria',
      email: 'maria@example.com',
      password: 'senha-de-teste',
    },
  });
  const user = await app.prisma.user.findFirstOrThrow();
  await report(
    {},
    { cookies: { safezone_session: account.cookies[0]?.value ?? '' } }
  );
  const stored = await app.prisma.occurrence.findFirstOrThrow();

  expect(Object.keys(stored).sort()).toEqual([
    'address',
    'city',
    'createdAt',
    'description',
    'id',
    'latitude',
    'longitude',
    'neighborhood',
    'state',
    'status',
    'type',
    'zipCode',
  ]);
  expect(JSON.stringify(stored)).not.toContain(user.id);
});

it('lists the most recent first', async () => {
  await report();
  await report({ type: 'MASS_ROBBERY' });
  await approveAll();

  expect((await list()).map(({ type }: { type: string }) => type)).toEqual([
    'MASS_ROBBERY',
    'THEFT',
  ]);
});

it('counts only the occurrences of the current year', async () => {
  await report();
  await report();
  await approveAll();
  const old = await app.prisma.occurrence.findFirstOrThrow();
  await app.prisma.occurrence.update({
    where: { id: old.id },
    data: { createdAt: new Date('2020-06-01T12:00:00Z') },
  });

  expect(await getTotal()).toBe(1);
});

it.each([
  ['unknown type', { type: 'OTHER' }],
  ['missing position', { latitude: undefined }],
  ['position outside the state', { latitude: -23.55, longitude: -46.63 }],
  ['invalid zip code', { zipCode: '123' }],
  ['blank neighborhood', { neighborhood: ' ' }],
])('rejects %s', async (_case, change) => {
  expect((await report(change)).statusCode).toBe(400);
  expect(await app.prisma.occurrence.count()).toBe(0);
});

it('limits the reports of each IP address', async () => {
  const statusCodes: number[] = [];

  for (let i = 0; i < 6; i++) {
    const response = await report({}, { remoteAddress: '198.51.100.3' });
    statusCodes.push(response.statusCode);
  }

  expect(statusCodes).toEqual([204, 204, 204, 204, 204, 429]);
});
