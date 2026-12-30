# Backend

API em Node.js com TypeScript, Fastify e Prisma, com banco PostgreSQL 18. Nesta etapa a API tem
somente a base. As telas ainda não usam a API; isso acontece na etapa 6.

```text
backend/
  prisma/
    schema.prisma       Modelo do banco
    migrations/         Mudanças do banco, em ordem
  src/
    server.ts           Inicia e encerra o servidor
    app.ts              Monta a aplicação: plugins e rotas
    config/env.ts       Lê e valida as variáveis de ambiente
    plugins/            Conexão com o banco e tratamento de erros
    routes/             Rotas da API
    generated/          Cliente do Prisma, gerado automaticamente e não versionado
```

## Rotas

| Método | Caminho | Resposta |
|---|---|---|
| GET | `/api/health` | `200` se a API está no ar |
| GET | `/api/health/ready` | `200` se o banco responde, `503` se não |

O navegador acessa a API pelo mesmo endereço do site, no caminho `/api`. O Vite, em desenvolvimento,
e o Nginx, em produção, repassam as chamadas. A API e o banco não ficam expostos fora do Docker.

Erros têm sempre o mesmo formato. Detalhes de erros internos ficam somente no log:

```json
{ "statusCode": 404, "message": "Recurso não encontrado." }
```

## Banco de dados

| Tabela | Conteúdo |
|---|---|
| `users` | Usuários. A senha é guardada somente como hash |
| `occurrences` | Ocorrências registradas |
| `news` | Notícias |
| `contact_messages` | Mensagens do Fale Conosco |

`occurrences` não tem ligação com `users` nem guarda dados de quem registrou. Isso sustenta a promessa de
anonimato do site e não deve ser alterado.

Os tipos de ocorrência são os do formulário: `VEHICLE_ROBBERY` (roubo de veículo), `MASS_ROBBERY` (arrastão),
`THEFT` (furto) e `PEDESTRIAN_ROBBERY` (assalto a pedestre).

### Mudar o banco

1. Altere `backend/prisma/schema.prisma`.
2. Com o ambiente de desenvolvimento no ar, crie a migração:

   ```bash
   docker compose exec api yarn db:migrate --name descricao_da_mudanca
   ```

3. Confira o SQL gerado e inclua a pasta da migração no commit.

As migrações pendentes são aplicadas automaticamente ao subir os ambientes. Nunca altere uma migração que
já entrou na `main`; crie outra.

### Acessar o banco de desenvolvimento

```bash
docker compose exec db psql -U safezone
```

## Variáveis de ambiente

O Docker Compose já define as variáveis necessárias.

| Variável | Obrigatória | Padrão |
|---|---|---|
| `DATABASE_URL` | Sim | - |
| `PORT` | Não | `3333` |
| `LOG_LEVEL` | Não | `info` |

## Segurança e privacidade

- Limite de 100 requisições por minuto para cada endereço IP.
- Cabeçalhos de segurança pelo `@fastify/helmet`.
- Os logs de acesso da API e do Nginx não registram o endereço IP dos visitantes.
- Em produção, a API roda com um usuário sem privilégios.

## Versão do Prisma

`prisma`, `@prisma/client` e `@prisma/adapter-pg` devem ter sempre a mesma versão. O projeto usa a 7.10.1,
pois o cliente da versão 8 ainda não havia sido publicado.

## Verificações

```bash
docker compose exec api yarn typecheck
docker compose exec api yarn lint
```
