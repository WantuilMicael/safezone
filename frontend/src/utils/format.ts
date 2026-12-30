const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const numberFormat = new Intl.NumberFormat('pt-BR');
const percentFormat = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 4,
});
const dateFormat = new Intl.DateTimeFormat('pt-BR');
const dateTimeFormat = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeStyle: 'short',
});

export const formatNumber = (value: number) => numberFormat.format(value);

export const formatPercent = (value: number) => percentFormat.format(value);

export const formatDateTime = (isoDate: string) =>
  dateTimeFormat.format(new Date(isoDate));

/** Formats a past date in relation to now, such as "Há 18 min". */
export function formatTimeAgo(isoDate: string): string {
  const date = new Date(isoDate);
  const elapsed = Date.now() - date.getTime();

  if (elapsed < MINUTE) {
    return 'Agora mesmo';
  }

  if (elapsed < HOUR) {
    return `Há ${Math.floor(elapsed / MINUTE)} min`;
  }

  if (elapsed < DAY) {
    const hours = Math.floor(elapsed / HOUR);
    return `Há ${hours} ${hours === 1 ? 'hora' : 'horas'}`;
  }

  if (elapsed < 30 * DAY) {
    const days = Math.floor(elapsed / DAY);
    return `Há ${days} ${days === 1 ? 'dia' : 'dias'}`;
  }

  return `Em ${dateFormat.format(date)}`;
}

/** Formats a date without time, such as "2026-01-31", without time zones. */
export function formatDate(isoDate: string): string {
  return isoDate.split('-').reverse().join('/');
}
