import type {
  Occurrence,
  OccurrenceStatus,
  OccurrenceType,
  PrismaClient,
} from '../generated/prisma/client.js';

// Number of occurrences sent to the map, starting from the most recent
const MAX_LISTED = 500;

export interface NewOccurrence {
  type: OccurrenceType;
  description?: string;
  zipCode?: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
}

/** Two decimal places move the point up to about 750 meters. */
function approximate(coordinate: Occurrence['latitude']): number {
  return Number(Number(coordinate).toFixed(2));
}

/**
 * The only data anyone can see. The address, zip code, description and exact
 * position could identify the victim or who made the report.
 */
function toPublic(occurrence: Occurrence) {
  return {
    id: occurrence.id,
    type: occurrence.type,
    neighborhood: occurrence.neighborhood,
    city: occurrence.city,
    latitude: approximate(occurrence.latitude),
    longitude: approximate(occurrence.longitude),
    createdAt: occurrence.createdAt.toISOString(),
  };
}

export async function createOccurrence(
  prisma: PrismaClient,
  data: NewOccurrence
): Promise<void> {
  await prisma.occurrence.create({
    data: {
      type: data.type,
      description: data.description?.trim() || null,
      zipCode: data.zipCode?.replace('-', '') || null,
      address: data.address.trim(),
      neighborhood: data.neighborhood.trim(),
      city: data.city.trim(),
      state: data.state.trim(),
      latitude: data.latitude,
      longitude: data.longitude,
    },
  });
}

export async function listOccurrences(prisma: PrismaClient) {
  const occurrences = await prisma.occurrence.findMany({
    where: {
      status: 'APPROVED',
      latitude: { not: null },
      longitude: { not: null },
    },
    orderBy: { createdAt: 'desc' },
    take: MAX_LISTED,
  });

  return occurrences.map(toPublic);
}

export async function getStatistics(prisma: PrismaClient) {
  const year = Number(
    new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      timeZone: 'America/Sao_Paulo',
    }).format(new Date())
  );
  const totalOccurrences = await prisma.occurrence.count({
    where: {
      status: 'APPROVED',
      createdAt: { gte: new Date(`${year}-01-01T00:00:00-03:00`) },
    },
  });

  return { year, totalOccurrences };
}

/**
 * Moderators see the public data and the description. The address, zip code
 * and exact position stay hidden from them too.
 */
export async function listForModeration(
  prisma: PrismaClient,
  status: OccurrenceStatus,
  limit: number
) {
  const [occurrences, total] = await Promise.all([
    prisma.occurrence.findMany({
      where: { status },
      // Whoever has waited the longest is reviewed first
      orderBy: { createdAt: status === 'PENDING' ? 'asc' : 'desc' },
      take: limit,
    }),
    prisma.occurrence.count({ where: { status } }),
  ]);

  return {
    occurrences: occurrences.map((occurrence) => ({
      ...toPublic(occurrence),
      description: occurrence.description,
    })),
    total,
  };
}

/**
 * With currentStatus, changes only an occurrence still in that status, so that
 * a moderator does not undo the decision of another by accident.
 */
export async function setOccurrenceStatus(
  prisma: PrismaClient,
  id: string,
  status: 'APPROVED' | 'REJECTED',
  currentStatus?: OccurrenceStatus
): Promise<boolean> {
  const { count } = await prisma.occurrence.updateMany({
    where: { id, status: currentStatus },
    data: { status },
  });
  return count > 0;
}
