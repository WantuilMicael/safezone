import type {
  Occurrence,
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
) {
  const occurrence = await prisma.occurrence.create({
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

  return toPublic(occurrence);
}

export async function listOccurrences(prisma: PrismaClient) {
  const occurrences = await prisma.occurrence.findMany({
    where: { latitude: { not: null }, longitude: { not: null } },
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
    where: { createdAt: { gte: new Date(`${year}-01-01T00:00:00-03:00`) } },
  });

  return { year, totalOccurrences };
}
