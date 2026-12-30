import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';

import { env } from '../config/env.js';
import { Prisma } from '../generated/prisma/client.js';
import { hashPassword, verifyPassword } from '../services/password.js';
import {
  createSession,
  deleteSession,
  findSessionUser,
  SESSION_COOKIE,
  SESSION_DURATION_SECONDS,
} from '../services/session.js';

const cookieOptions = {
  path: '/api',
  httpOnly: true,
  sameSite: 'lax',
  secure: env.isProduction,
} as const;

interface LoginBody {
  email: string;
  password: string;
}

interface RegisterBody extends LoginBody {
  name: string;
}

const emailSchema = { type: 'string', format: 'email', maxLength: 254 };

const registerSchema = {
  type: 'object',
  properties: {
    name: { type: 'string', pattern: '\\S', maxLength: 120 },
    email: emailSchema,
    password: { type: 'string', minLength: 8, maxLength: 128 },
  },
  required: ['name', 'email', 'password'],
};

const loginSchema = {
  type: 'object',
  properties: {
    email: emailSchema,
    password: { type: 'string', minLength: 1, maxLength: 128 },
  },
  required: ['email', 'password'],
};

const userResponseSchema = {
  type: 'object',
  properties: {
    user: {
      type: 'object',
      nullable: true,
      properties: {
        name: { type: 'string' },
        email: { type: 'string' },
        isModerator: { type: 'boolean' },
      },
      required: ['name', 'email', 'isModerator'],
    },
  },
  required: ['user'],
};

export default async function authRoutes(app: FastifyInstance) {
  // Stricter than the global limit, to slow down password guessing
  const config = { rateLimit: { max: 10, timeWindow: '1 minute' } };

  async function startSession(
    request: FastifyRequest,
    reply: FastifyReply,
    userId: string
  ) {
    const previousToken = request.cookies[SESSION_COOKIE];

    if (previousToken) {
      await deleteSession(app.prisma, previousToken);
    }

    const token = await createSession(app.prisma, userId);

    reply.setCookie(SESSION_COOKIE, token, {
      ...cookieOptions,
      maxAge: SESSION_DURATION_SECONDS,
    });
  }

  app.post<{ Body: RegisterBody }>(
    '/register',
    {
      config,
      schema: { body: registerSchema, response: { 201: userResponseSchema } },
    },
    async (request, reply) => {
      const name = request.body.name.trim();
      const email = request.body.email.toLowerCase();
      const passwordHash = await hashPassword(request.body.password);

      try {
        const user = await app.prisma.user.create({
          data: { name, email, passwordHash },
        });

        await startSession(request, reply, user.id);

        return reply.status(201).send({ user });
      } catch (error) {
        if (
          error instanceof Prisma.PrismaClientKnownRequestError &&
          error.code === 'P2002'
        ) {
          return reply.status(409).send({
            statusCode: 409,
            message: 'Já existe uma conta com este e-mail.',
          });
        }

        throw error;
      }
    }
  );

  app.post<{ Body: LoginBody }>(
    '/login',
    {
      config,
      schema: { body: loginSchema, response: { 200: userResponseSchema } },
    },
    async (request, reply) => {
      const user = await app.prisma.user.findUnique({
        where: { email: request.body.email.toLowerCase() },
      });
      const isValid = await verifyPassword(
        user?.passwordHash,
        request.body.password
      );

      if (!user || !isValid) {
        return reply.status(401).send({
          statusCode: 401,
          message: 'E-mail ou senha incorretos.',
        });
      }

      await startSession(request, reply, user.id);

      return { user };
    }
  );

  app.post('/logout', async (request, reply) => {
    const token = request.cookies[SESSION_COOKIE];

    if (token) {
      await deleteSession(app.prisma, token);
    }

    return reply.clearCookie(SESSION_COOKIE, cookieOptions).status(204).send();
  });

  app.get(
    '/me',
    { schema: { response: { 200: userResponseSchema } } },
    async (request, reply) => {
      const token = request.cookies[SESSION_COOKIE];

      reply.header('Cache-Control', 'no-store');

      return { user: token ? await findSessionUser(app.prisma, token) : null };
    }
  );
}
