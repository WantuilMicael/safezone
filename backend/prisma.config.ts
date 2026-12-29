import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: {
    // Generating the client does not need a database, so the URL is optional here
    url: process.env.DATABASE_URL ?? '',
  },
});
