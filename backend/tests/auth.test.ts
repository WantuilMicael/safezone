import type { FastifyInstance, LightMyRequestResponse } from 'fastify';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { cleanDatabase, createTestApp, send } from './helpers.js';

const ACCOUNT = {
  name: 'Maria Teste',
  email: 'maria@example.com',
  password: 'senha-de-teste',
};

let app: FastifyInstance;

beforeAll(async () => {
  app = await createTestApp();
});
beforeEach(() => cleanDatabase(app));
afterAll(() => app.close());

const post = (path: string, payload?: object, cookies = {}) =>
  send(app, { method: 'POST', url: `/api/auth/${path}`, payload, cookies });

const getSession = (response: LightMyRequestResponse) => ({
  safezone_session: response.cookies[0]?.value ?? '',
});

const getUser = async (cookies = {}) =>
  (await send(app, { url: '/api/auth/me', cookies })).json().user;

describe('register', () => {
  it('creates the account and starts the session', async () => {
    const response = await post('register', {
      ...ACCOUNT,
      email: 'Maria@Example.com',
    });

    expect(response.statusCode).toBe(201);
    expect(response.json()).toEqual({
      user: { name: ACCOUNT.name, email: ACCOUNT.email, isModerator: false },
    });
    expect(response.cookies[0]).toMatchObject({
      httpOnly: true,
      sameSite: 'Lax',
    });
    expect(await getUser(getSession(response))).toMatchObject({
      email: ACCOUNT.email,
    });
  });

  it('stores only hashes of the password and of the session', async () => {
    const response = await post('register', ACCOUNT);
    const user = await app.prisma.user.findFirstOrThrow();
    const session = await app.prisma.session.findFirstOrThrow();

    expect(user.passwordHash).toMatch(/^\$argon2id\$/);
    expect(session.tokenHash).not.toBe(getSession(response).safezone_session);
  });

  it('rejects an email already in use', async () => {
    await post('register', ACCOUNT);
    const response = await post('register', {
      ...ACCOUNT,
      email: 'MARIA@example.com',
    });

    expect(response.statusCode).toBe(409);
    expect(response.cookies).toHaveLength(0);
  });

  it.each([
    ['short password', { password: '1234567' }],
    ['invalid email', { email: 'maria' }],
    ['blank name', { name: '  ' }],
  ])('rejects %s', async (_case, change) => {
    const response = await post('register', { ...ACCOUNT, ...change });
    expect(response.statusCode).toBe(400);
  });
});

describe('login', () => {
  beforeEach(async () => {
    await post('register', ACCOUNT);
  });

  it('starts a session', async () => {
    const response = await post('login', ACCOUNT);

    expect(response.statusCode).toBe(200);
    expect(await getUser(getSession(response))).not.toBeNull();
  });

  it('gives the same answer for wrong password and unknown email', async () => {
    const wrongPassword = await post('login', {
      ...ACCOUNT,
      password: 'errada',
    });
    const unknownEmail = await post('login', {
      ...ACCOUNT,
      email: 'outra@example.com',
    });

    expect(wrongPassword.statusCode).toBe(401);
    expect(unknownEmail.statusCode).toBe(401);
    expect(unknownEmail.body).toBe(wrongPassword.body);
  });

  it('limits the attempts of each IP address', async () => {
    const statusCodes: number[] = [];

    for (let i = 0; i < 11; i++) {
      const response = await send(app, {
        method: 'POST',
        url: '/api/auth/login',
        payload: { ...ACCOUNT, password: 'errada' },
        remoteAddress: '198.51.100.2',
      });
      statusCodes.push(response.statusCode);
    }

    expect(statusCodes.at(-2)).toBe(401);
    expect(statusCodes.at(-1)).toBe(429);
  });
});

describe('session', () => {
  it('ends on logout', async () => {
    const session = getSession(await post('register', ACCOUNT));
    const response = await post('logout', undefined, session);

    expect(response.statusCode).toBe(204);
    expect(await getUser(session)).toBeNull();
  });

  it('is not valid after it expires', async () => {
    const session = getSession(await post('register', ACCOUNT));
    await app.prisma.session.updateMany({
      data: { expiresAt: new Date(Date.now() - 1000) },
    });

    expect(await getUser(session)).toBeNull();
  });

  it('does not accept unknown tokens', async () => {
    expect(await getUser({ safezone_session: 'falso' })).toBeNull();
    expect(await getUser()).toBeNull();
  });
});
