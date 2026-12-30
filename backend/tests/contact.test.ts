import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, beforeEach, expect, it } from 'vitest';

import {
  listContactMessages,
  removeContactMessage,
} from '../src/services/contact.js';
import { cleanDatabase, createTestApp, send } from './helpers.js';

const MESSAGE = {
  name: 'Ana Teste',
  email: 'ana@example.com',
  phone: '(21) 99999-1234',
  city: 'São Gonçalo',
  state: 'Rio de Janeiro',
  message: 'Mensagem de teste',
};

let app: FastifyInstance;

beforeAll(async () => {
  app = await createTestApp();
});
beforeEach(() => cleanDatabase(app));
afterAll(() => app.close());

const submit = (change = {}, options = {}) =>
  send(app, {
    method: 'POST',
    url: '/api/contact',
    payload: { ...MESSAGE, ...change },
    ...options,
  });

it('stores, lists and removes a message', async () => {
  const response = await submit();
  expect(response.statusCode).toBe(204);

  const { messages, total } = await listContactMessages(app.prisma, 50);
  expect(total).toBe(1);
  expect(messages[0]).toMatchObject({
    ...MESSAGE,
    phone: '21999991234',
  });

  const id = messages[0]?.id ?? '';
  expect(await removeContactMessage(app.prisma, id)).toBe(true);
  expect(await removeContactMessage(app.prisma, id)).toBe(false);
});

it('accepts a message without phone, city and state', async () => {
  const response = await submit({ phone: undefined, city: ' ', state: '' });
  expect(response.statusCode).toBe(204);

  const { messages } = await listContactMessages(app.prisma, 1);
  expect(messages[0]).toMatchObject({ phone: null, city: null, state: null });
});

it('does not expose the messages', async () => {
  const response = await send(app, { url: '/api/contact' });
  expect(response.statusCode).toBe(404);
});

it.each([
  ['blank name', { name: ' ' }],
  ['invalid email', { email: 'ana' }],
  ['invalid phone', { phone: '999' }],
  ['long city', { city: 'a'.repeat(121) }],
  ['long state', { state: 'a'.repeat(61) }],
  ['blank message', { message: '\n' }],
])('rejects %s', async (_case, change) => {
  expect((await submit(change)).statusCode).toBe(400);
});

it('limits the messages of each IP address', async () => {
  const statusCodes: number[] = [];

  for (let i = 0; i < 6; i++) {
    const response = await submit({}, { remoteAddress: '198.51.100.4' });
    statusCodes.push(response.statusCode);
  }

  expect(statusCodes).toEqual([204, 204, 204, 204, 204, 429]);
});
