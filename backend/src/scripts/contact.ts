import { createPrismaClient } from '../database.js';
import {
  listContactMessages,
  removeContactMessage,
} from '../services/contact.js';

const MAX_LISTED = 50;

const USAGE = `Uso:
  contact list          Mostra as ${MAX_LISTED} mensagens mais recentes
  contact remove <id>   Remove a mensagem`;

const dateFormat = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'America/Sao_Paulo',
});

/**
 * Anyone can send a message, so control characters are removed: they could
 * change what the terminal shows.
 */
function toSafeText(text: string): string {
  return text.replace(/[^\P{C}\n]/gu, '');
}

async function list(): Promise<string> {
  const { messages, total } = await listContactMessages(prisma, MAX_LISTED);
  const blocks = messages.map((item) =>
    [
      `ID: ${item.id}`,
      `Data: ${dateFormat.format(item.createdAt)}`,
      `Nome: ${item.name}`,
      `E-mail: ${item.email}`,
      `Celular: ${item.phone ?? '-'}`,
      `CEP: ${item.zipCode ?? '-'}`,
      // The indentation keeps the text from imitating the fields above
      `Mensagem:\n    ${item.message.replace(/\r?\n/g, '\n    ')}`,
    ].join('\n')
  );

  return toSafeText(
    [...blocks, `Mostrando ${messages.length} de ${total}.`].join('\n\n')
  );
}

async function remove(id: string): Promise<string> {
  const isId = /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id);

  if (!isId || !(await removeContactMessage(prisma, id))) {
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
