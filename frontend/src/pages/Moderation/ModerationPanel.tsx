import { useEffect, useRef, useState } from 'react';

import { useOccurrences } from '../../contexts/occurrences-context';
import { getErrorMessage } from '../../services/api';
import {
  getModerationList,
  moderateOccurrence,
  type ModerationList,
  type ModerationOccurrence,
  type OccurrenceStatus,
} from '../../services/moderation';
import { OCCURRENCE_TYPES } from '../../services/occurrences';
import { formatDateTime, formatNumber } from '../../utils/format';

const TABS: { status: OccurrenceStatus; label: string; empty: string }[] = [
  {
    status: 'PENDING',
    label: 'Pendentes',
    empty: 'Nenhuma ocorrência aguarda análise.',
  },
  {
    status: 'APPROVED',
    label: 'Aprovadas',
    empty: 'Nenhuma ocorrência aprovada.',
  },
  {
    status: 'REJECTED',
    label: 'Recusadas',
    empty: 'Nenhuma ocorrência recusada.',
  },
];

interface LoadedList extends ModerationList {
  status: OccurrenceStatus;
  error: string;
}

interface Notice {
  text: string;
  isError: boolean;
}

export default function ModerationPanel() {
  const { refresh } = useOccurrences();
  const [status, setStatus] = useState<OccurrenceStatus>('PENDING');
  const [loaded, setLoaded] = useState<LoadedList | null>(null);
  const [reloadCount, setReloadCount] = useState(0);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [isSending, setIsSending] = useState(false);
  const summaryRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    let isActive = true;

    getModerationList(status)
      .then((list) => ({ ...list, status, error: '' }))
      .catch((error) => ({
        occurrences: [],
        total: 0,
        status,
        error: getErrorMessage(error),
      }))
      .then((newList) => {
        if (isActive) {
          setLoaded(newList);
        }
      });

    return () => {
      isActive = false;
    };
  }, [status, reloadCount]);

  // The list of another tab is never shown while the new one loads
  const list = loaded?.status === status ? loaded : null;

  const changeTab = (newStatus: OccurrenceStatus) => {
    setStatus(newStatus);
    setNotice(null);
    setReloadCount((count) => count + 1);
  };

  const moderate = async (
    { id, neighborhood }: ModerationOccurrence,
    newStatus: 'APPROVED' | 'REJECTED'
  ) => {
    setIsSending(true);
    setNotice(null);

    try {
      await moderateOccurrence(id, status, newStatus);
      setNotice({
        text: `Ocorrência em ${neighborhood} ${newStatus === 'APPROVED' ? 'aprovada' : 'recusada'}.`,
        isError: false,
      });
      // Updates the map and the statistics too
      refresh();
    } catch (error) {
      setNotice({ text: getErrorMessage(error), isError: true });
    }

    // The button pressed leaves the page, so the focus needs a new place
    summaryRef.current?.focus();
    setReloadCount((count) => count + 1);
    setIsSending(false);
  };

  const getSummary = () => {
    if (!list) {
      return 'Carregando ocorrências...';
    }

    if (list.error) {
      return list.error;
    }

    if (list.occurrences.length === 0) {
      return TABS.find((tab) => tab.status === status)?.empty;
    }

    return `Mostrando ${formatNumber(list.occurrences.length)} de ${formatNumber(list.total)}.`;
  };

  return (
    <section className='moderation-panel' aria-label='Ocorrências'>
      <div
        className='moderation-tabs'
        role='group'
        aria-label='Filtrar por situação'
      >
        {TABS.map((tab) => (
          <button
            key={tab.status}
            type='button'
            className='moderation-tab label-lg'
            aria-pressed={status === tab.status}
            disabled={isSending}
            onClick={() => changeTab(tab.status)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {notice && (
        <p
          className={`form-notice ${notice.isError ? 'form-notice--error' : ''}`}
          role={notice.isError ? 'alert' : 'status'}
        >
          {notice.text}
        </p>
      )}

      <p ref={summaryRef} className='text-muted' tabIndex={-1}>
        {getSummary()}
      </p>

      <ul className='moderation-list'>
        {list?.occurrences.map((item) => (
          <li key={item.id} className='moderation-item card'>
            <div className='moderation-meta'>
              <span className='badge label-sm'>
                {OCCURRENCE_TYPES[item.type]}
              </span>
              <span className='mono-sm text-muted'>
                {formatDateTime(item.createdAt)}
              </span>
            </div>
            <h2 className='moderation-text title-lg'>
              {item.neighborhood} — {item.city}
            </h2>
            <p className='moderation-description moderation-text'>
              {item.description ?? 'Sem descrição.'}
            </p>
            <p className='label-md text-muted'>
              Posição aproximada: {item.latitude}, {item.longitude}
            </p>
            <div className='moderation-actions'>
              {status !== 'APPROVED' && (
                <button
                  type='button'
                  className='button label-lg'
                  disabled={isSending}
                  onClick={() => moderate(item, 'APPROVED')}
                >
                  Aprovar
                </button>
              )}
              {status !== 'REJECTED' && (
                <button
                  type='button'
                  className='button button--secondary label-lg'
                  disabled={isSending}
                  onClick={() => moderate(item, 'REJECTED')}
                >
                  Recusar
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
