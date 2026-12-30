import fp from 'fastify-plugin';

/**
 * PostgreSQL does not store the null character. Without this check, a text with
 * it would pass the validation and fail only in the database, with error 500.
 */
export default fp(async (app) => {
  app.addHook('preValidation', async (request, reply) => {
    const values = Object.values(request.body ?? {});

    if (
      values.some((value) => typeof value === 'string' && value.includes('\0'))
    ) {
      return reply.status(400).send({
        statusCode: 400,
        message: 'Dados inválidos. Confira os campos e tente novamente.',
      });
    }
  });
});
