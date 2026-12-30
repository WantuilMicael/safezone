const dateFormat = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'America/Sao_Paulo',
});

export const formatDateTime = (date: Date) => dateFormat.format(date);

/*
 * Anyone can send these texts, so control characters are removed: they could
 * change what the terminal shows.
 */

/** Shows a text sent by a visitor in a single line. */
export function toLine(text: string): string {
  return text.replace(/\s+/g, ' ').replace(/\p{C}/gu, '');
}

/** Shows a long text, indented so that it does not imitate other fields. */
export function toBlock(text: string): string {
  return text
    .split(/\r?\n/)
    .map((line) => `    ${toLine(line)}`)
    .join('\n');
}

export function isUuid(text: string): boolean {
  return /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(text);
}
