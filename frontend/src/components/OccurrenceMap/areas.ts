import type { Occurrence } from '../../services/occurrences';

// Occurrences in the same area needed to show it as high incidence
const HIGH_INCIDENCE = 3;

export interface Area {
  id: string;
  position: [latitude: number, longitude: number];
  level: 'high' | 'alert';
  count: number;
  latest: Occurrence;
}

/**
 * Positions from the API are rounded, so occurrences close to each other have
 * the same one and become a single marker.
 */
export function groupByArea(occurrences: Occurrence[]): Area[] {
  const areas = new Map<string, Area>();

  for (const occurrence of occurrences) {
    const { latitude, longitude } = occurrence;
    const id = `${latitude},${longitude}`;
    const area = areas.get(id);

    if (area) {
      area.count += 1;
      area.level = area.count >= HIGH_INCIDENCE ? 'high' : 'alert';
    } else {
      areas.set(id, {
        id,
        position: [latitude, longitude],
        level: 'alert',
        count: 1,
        latest: occurrence,
      });
    }
  }

  return [...areas.values()];
}
