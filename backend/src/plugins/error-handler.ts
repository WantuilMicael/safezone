import type { FastifyError } from 'fastify';
import fp from 'fastify-plugin';

export default fp(async (app) => {
  app.setErrorHandler((error: FastifyError, request, reply) => {
    const statusCode = error.statusCode ?? 500;

    if (statusCode >= 500) {
      // The details go to the log only, never to the client
      request.log.error(error);
      return reply.status(statusCode).send({
        statusCode,
        message: 'Erro interno. Tente novamente mais tarde.',
      });
    }

    return reply.status(statusCode).send({
      statusCode,
      message: error.message,
    });
  });

  app.setNotFoundHandler((_request, reply) =>
    reply.status(404).send({
      statusCode: 404,
      message: 'Recurso não encontrado.',
    })
  );
});
