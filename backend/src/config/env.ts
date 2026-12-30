function readRequired(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`A variável de ambiente ${name} é obrigatória.`);
  }

  return value;
}

function readPort(name: string, defaultValue: number): number {
  const port = Number(process.env[name] || defaultValue);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      `A variável de ambiente ${name} deve ser uma porta válida.`
    );
  }

  return port;
}

export const env = {
  databaseUrl: readRequired('DATABASE_URL'),
  port: readPort('PORT', 3333),
  isProduction: process.env.NODE_ENV === 'production',
  logLevel: process.env.LOG_LEVEL || 'info',
};
