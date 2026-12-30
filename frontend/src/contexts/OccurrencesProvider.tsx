import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  createOccurrence,
  getOccurrences,
  getStatistics,
  type NewOccurrence,
  type Occurrence,
  type Statistics,
} from '../services/occurrences';
import { OccurrencesContext } from './occurrences-context';

const REFRESH_INTERVAL = 60 * 1000;

interface OccurrencesProviderProps {
  children: ReactNode;
}

export default function OccurrencesProvider({
  children,
}: OccurrencesProviderProps) {
  const [occurrences, setOccurrences] = useState<Occurrence[]>([]);
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [hasError, setHasError] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [newOccurrences, newStatistics] = await Promise.all([
        getOccurrences(),
        getStatistics(),
      ]);
      setOccurrences(newOccurrences);
      setStatistics(newStatistics);
      setHasError(false);
    } catch {
      // Keeps the data already on the screen until the next attempt
      setHasError(true);
    }
  }, []);

  useEffect(() => {
    const refreshIfVisible = () => {
      if (!document.hidden) {
        refresh();
      }
    };

    // Runs after the effect, so that the first render is not repeated
    const firstLoad = setTimeout(refresh);
    const interval = setInterval(refreshIfVisible, REFRESH_INTERVAL);
    document.addEventListener('visibilitychange', refreshIfVisible);

    return () => {
      clearTimeout(firstLoad);
      clearInterval(interval);
      document.removeEventListener('visibilitychange', refreshIfVisible);
    };
  }, [refresh]);

  const register = useCallback(
    async (occurrence: NewOccurrence) => {
      await createOccurrence(occurrence);
      await refresh();
    },
    [refresh]
  );

  const value = useMemo(
    () => ({ occurrences, statistics, hasError, register }),
    [occurrences, statistics, hasError, register]
  );

  return (
    <OccurrencesContext.Provider value={value}>
      {children}
    </OccurrencesContext.Provider>
  );
}
