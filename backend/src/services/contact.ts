import type { PrismaClient } from '../generated/prisma/client.js';

export interface NewContactMessage {
  name: string;
  email: string;
  phone?: string;
  city?: string;
  state?: string;
  message: string;
}

export async function createContactMessage(
  prisma: PrismaClient,
  data: NewContactMessage
): Promise<void> {
  await prisma.contactMessage.create({
    data: {
      name: data.name.trim(),
      email: data.email,
      phone: data.phone?.replace(/\D/g, '') || null,
      city: data.city?.trim() || null,
      state: data.state?.trim() || null,
      message: data.message.trim(),
    },
  });
}

export async function listContactMessages(prisma: PrismaClient, limit: number) {
  const [messages, total] = await Promise.all([
    prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
    }),
    prisma.contactMessage.count(),
  ]);

  return { messages, total };
}

export async function removeContactMessage(
  prisma: PrismaClient,
  id: string
): Promise<boolean> {
  const { count } = await prisma.contactMessage.deleteMany({ where: { id } });
  return count > 0;
}
