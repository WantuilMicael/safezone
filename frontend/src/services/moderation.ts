import { request } from './api';
import type { Occurrence } from './occurrences';

export type OccurrenceStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface ModerationOccurrence extends Occurrence {
  description: string | null;
}

export interface ModerationList {
  occurrences: ModerationOccurrence[];
  /** Includes the occurrences that are not in the list. */
  total: number;
}

export function getModerationList(
  status: OccurrenceStatus
): Promise<ModerationList> {
  return request(`/moderation/occurrences?status=${status}`);
}

export function moderateOccurrence(
  id: string,
  currentStatus: OccurrenceStatus,
  status: 'APPROVED' | 'REJECTED'
): Promise<void> {
  return request(`/moderation/occurrences/${id}`, {
    method: 'PATCH',
    body: { currentStatus, status },
  });
}
