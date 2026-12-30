import { readFile } from 'node:fs/promises';

import { createPrismaClient } from '../database.js';
import { parseNews, publishNews, removeNews } from '../services/news.js';

const USAGE = `Uso:
  news publish <arquivo.json>   Publica a notícia ou atualiza a de mesmo slug
  news remove <slug>            Remove a notícia`;

async function publish(file: string): Promise<string> {
  // Some Windows editors add an invisible mark (BOM) to the start of the file
  const text = (await readFile(file, 'utf8')).replace(/^\uFEFF/, '');
  const news = parseNews(JSON.parse(text));

  await publishNews(prisma, news);

  return `Notícia publicada: ${news.slug}`;
}

async function remove(slug: string): Promise<string> {
  if (!(await removeNews(prisma, slug))) {
    throw new Error(`Notícia não encontrada: ${slug}`);
  }

  return `Notícia removida: ${slug}`;
}

const prisma = createPrismaClient();
const [command, argument] = process.argv.slice(2);

try {
  if (command === 'publish' && argument) {
    console.log(await publish(argument));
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
