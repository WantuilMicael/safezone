import { createHash, randomBytes } from 'node:crypto';

import type { PrismaClient } from '../generated/prisma/client.js';

export const SESSION_COOKIE = 'safezone_session';
export const SESSION_DURATION_SECONDS = 7 * 24 * 60 * 60;

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export async function createSession(
  prisma: PrismaClient,
  userId: string
): Promise<string> {
  const token = randomBytes(32).toString('base64url');
  const now = Date.now();

  await prisma.$transaction([
    prisma.session.deleteMany({ where: { expiresAt: { lte: new Date(now) } } }),
    prisma.session.create({
      data: {
        tokenHash: hashToken(token),
        userId,
        expiresAt: new Date(now + SESSION_DURATION_SECONDS * 1000),
      },
    }),
  ]);

  return token;
}

export async function findSessionUser(prisma: PrismaClient, token: string) {
  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token), expiresAt: { gt: new Date() } },
    select: {
      user: { select: { name: true, email: true, isModerator: true } },
    },
  });

  return session?.user ?? null;
}

export async function deleteSession(
  prisma: PrismaClient,
  token: string
): Promise<void> {
  await prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } });
}
