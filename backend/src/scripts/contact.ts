import { createPrismaClient } from '../database.js';
import {
  listContactMessages,
  removeContactMessage,
} from '../services/contact.js';
import { formatDateTime, isUuid, toBlock, toLine } from './terminal.js';

const MAX_LISTED = 50;

const USAGE = `Uso:
  contact list          Mostra as ${MAX_LISTED} mensagens mais recentes
  contact remove <id>   Remove a mensagem`;

async function list(): Promise<string> {
  const { messages, total } = await listContactMessages(prisma, MAX_LISTED);
  const blocks = messages.map((item) =>
    [
      `ID: ${item.id}`,
      `Data: ${formatDateTime(item.createdAt)}`,
      `Nome: ${toLine(item.name)}`,
      `E-mail: ${toLine(item.email)}`,
      `Celular: ${item.phone ?? '-'}`,
      `Cidade: ${toLine(item.city ?? '-')}`,
      `Estado: ${toLine(item.state ?? '-')}`,
      `Mensagem:\n${toBlock(item.message)}`,
    ].join('\n')
  );

  return [...blocks, `Mostrando ${messages.length} de ${total}.`].join('\n\n');
}

async function remove(id: string): Promise<string> {
  if (!isUuid(id) || !(await removeContactMessage(prisma, id))) {
    throw new Error(`Mensagem não encontrada: ${id}`);
  }

  return `Mensagem removida: ${id}`;
}

const prisma = createPrismaClient();
const [command, argument] = process.argv.slice(2);

try {
  if (command === 'list') {
    console.log(await list());
  } else if (command === 'remove' && argument) {
    console.log(await remove(argument));
  } else {
    throw new Error(USAGE);
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
