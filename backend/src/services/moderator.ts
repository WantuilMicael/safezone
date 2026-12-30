import type { PrismaClient } from '../generated/prisma/client.js';

export async function listModerators(prisma: PrismaClient) {
  return prisma.user.findMany({
    where: { isModerator: true },
    orderBy: { name: 'asc' },
    select: { name: true, email: true, createdAt: true },
  });
}

/** Returns the account, or null when no account uses the email. */
export async function setModerator(
  prisma: PrismaClient,
  email: string,
  isModerator: boolean
) {
  const [account] = await prisma.user.updateManyAndReturn({
    where: { email: email.toLowerCase() },
    data: { isModerator },
    select: { name: true, email: true, createdAt: true },
  });

  return account ?? null;
}
