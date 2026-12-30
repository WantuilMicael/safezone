import { createPrismaClient } from '../database.js';
import { listModerators, setModerator } from '../services/moderator.js';
import { formatDateTime, toLine } from './terminal.js';

const USAGE = `Uso:
  moderators list             Mostra as contas de moderador
  moderators add <e-mail>     Permite que a conta aprove e recuse ocorrências
  moderators remove <e-mail>  Retira a permissão. A conta continua existindo`;

interface Account {
  name: string;
  email: string;
  createdAt: Date;
}

const describe = ({ name, email, createdAt }: Account) =>
  `${toLine(name)} <${toLine(email)}>, conta criada em ${formatDateTime(createdAt)}`;

async function list(): Promise<string> {
  const accounts = await listModerators(prisma);

  return accounts.length > 0
    ? accounts.map(describe).join('\n')
    : 'Nenhuma conta de moderador.';
}

async function change(email: string, isModerator: boolean): Promise<string> {
  const account = await setModerator(prisma, email, isModerator);

  if (!account) {
    throw new Error(`Não há conta com o e-mail: ${email}`);
  }

  // Emails are not confirmed, so the account may belong to someone else
  return isModerator
    ? `Permissão dada a: ${describe(account)}\nConfirme com a pessoa que esta conta é dela.`
    : `Permissão retirada de: ${describe(account)}`;
}

const prisma = createPrismaClient();
const [command, email] = process.argv.slice(2);

try {
  if (command === 'list') {
    console.log(await list());
  } else if (command === 'add' && email) {
    console.log(await change(email, true));
  } else if (command === 'remove' && email) {
    console.log(await change(email, false));
  } else {
    throw new Error(USAGE);
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
