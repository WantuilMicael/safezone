import { request } from './api';

export const OCCURRENCE_TYPES = {
  VEHICLE_ROBBERY: 'Roubo de Veículo',
  MASS_ROBBERY: 'Arrastão',
  THEFT: 'Furto',
  PEDESTRIAN_ROBBERY: 'Assalto a Pedestre',
};

export type OccurrenceType = keyof typeof OCCURRENCE_TYPES;

/** Public data of an occurrence. The position is approximate. */
export interface Occurrence {
  id: string;
  type: OccurrenceType;
  neighborhood: string;
  city: string;
  latitude: number;
  longitude: number;
  createdAt: string;
}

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

export interface Statistics {
  year: number;
  totalOccurrences: number;
}

export async function getOccurrences(): Promise<Occurrence[]> {
  const { occurrences } = await request<{ occurrences: Occurrence[] }>(
    '/occurrences'
  );
  return occurrences;
}

export async function createOccurrence(body: NewOccurrence): Promise<void> {
  await request('/occurrences', { method: 'POST', body });
}

export function getStatistics(): Promise<Statistics> {
  return request('/statistics');
}
