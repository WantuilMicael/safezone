import { createContext, useContext } from 'react';

import type { Occurrence, Statistics } from '../services/occurrences';

export interface OccurrencesContextValue {
  /** From the most recent to the oldest. */
  occurrences: Occurrence[];
  /** Null until the first response from the API. */
  statistics: Statistics | null;
  hasError: boolean;
  refresh: () => Promise<void>;
}

export const OccurrencesContext = createContext<OccurrencesContextValue | null>(
  null
);

export function useOccurrences(): OccurrencesContextValue {
  const context = useContext(OccurrencesContext);

  if (!context) {
    throw new Error(
      'useOccurrences deve ser usado dentro de OccurrencesProvider.'
    );
  }

  return context;
}
