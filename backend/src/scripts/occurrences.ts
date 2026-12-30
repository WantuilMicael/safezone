import { createPrismaClient } from '../database.js';
import type {
  OccurrenceStatus,
  OccurrenceType,
} from '../generated/prisma/client.js';
import {
  listForModeration,
  setOccurrenceStatus,
} from '../services/occurrence.js';
import { formatDateTime, isUuid, toBlock, toLine } from './terminal.js';

const MAX_LISTED = 50;

const USAGE = `Uso:
  occurrences pending        Mostra as ocorrências que aguardam análise
  occurrences approved       Mostra as aprovadas
  occurrences rejected       Mostra as recusadas
  occurrences approve <id>   Aprova: a ocorrência aparece no mapa
  occurrences reject <id>    Recusa: a ocorrência não aparece no mapa

Cada lista mostra até ${MAX_LISTED} ocorrências.`;

const LISTS = new Map<string | undefined, OccurrenceStatus>([
  ['pending', 'PENDING'],
  ['approved', 'APPROVED'],
  ['rejected', 'REJECTED'],
]);

const TYPE_NAMES: Record<OccurrenceType, string> = {
  VEHICLE_ROBBERY: 'Roubo de Veículo',
  MASS_ROBBERY: 'Arrastão',
  THEFT: 'Furto',
  PEDESTRIAN_ROBBERY: 'Assalto a Pedestre',
};

async function list(status: OccurrenceStatus): Promise<string> {
  const { occurrences, total } = await listForModeration(
    prisma,
    status,
    MAX_LISTED
  );
  const blocks = occurrences.map((item) =>
    [
      `ID: ${item.id}`,
      `Data: ${formatDateTime(new Date(item.createdAt))}`,
      `Tipo: ${TYPE_NAMES[item.type]}`,
      `Bairro: ${toLine(item.neighborhood)}`,
      `Município: ${toLine(item.city)}`,
      `Posição aproximada: ${item.latitude}, ${item.longitude}`,
      `Descrição:\n${toBlock(item.description ?? '-')}`,
    ].join('\n')
  );

  return [...blocks, `Mostrando ${occurrences.length} de ${total}.`].join(
    '\n\n'
  );
}

async function moderate(
  id: string,
  status: 'APPROVED' | 'REJECTED'
): Promise<string> {
  if (!isUuid(id) || !(await setOccurrenceStatus(prisma, id, status))) {
    throw new Error(`Ocorrência não encontrada: ${id}`);
  }

  return status === 'APPROVED'
    ? `Ocorrência aprovada: ${id}`
    : `Ocorrência recusada: ${id}`;
}

const prisma = createPrismaClient();
const [command, id] = process.argv.slice(2);
const listStatus = LISTS.get(command);

try {
  if (listStatus) {
    console.log(await list(listStatus));
  } else if (command === 'approve' && id) {
    console.log(await moderate(id, 'APPROVED'));
  } else if (command === 'reject' && id) {
    console.log(await moderate(id, 'REJECTED'));
  } else {
    throw new Error(USAGE);
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
