# Backend

API em Node.js com TypeScript, Fastify e Prisma, com banco PostgreSQL 18. Notícias e
Fale Conosco ainda não usam a API; isso acontece nas próximas partes da etapa 6.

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
    services/           Regras de senha, sessão e ocorrências
    generated/          Cliente do Prisma, gerado automaticamente e não versionado
```

## Rotas

| Método | Caminho | Resposta |
|---|---|---|
| GET | `/api/health` | `200` se a API está no ar |
| GET | `/api/health/ready` | `200` se o banco responde, `503` se não |
| POST | `/api/auth/register` | `201` com o usuário, já com a sessão iniciada. `409` se o e-mail já tem conta |
| POST | `/api/auth/login` | `200` com o usuário, ou `401` se os dados não conferem |
| POST | `/api/auth/logout` | `204`, com a sessão encerrada |
| GET | `/api/auth/me` | `200` com o usuário da sessão, ou `null` se não houver |
| GET | `/api/occurrences` | `200` com as 500 ocorrências mais recentes, só com dados públicos |
| POST | `/api/occurrences` | `201` com os dados públicos da ocorrência registrada |
| GET | `/api/statistics` | `200` com o ano atual e o total de ocorrências do ano |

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
| `sessions` | Sessões abertas. Guarda somente o hash do código de acesso |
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

## Cadastro e login

- A conta tem nome, e-mail e senha. O e-mail não diferencia maiúsculas de minúsculas.
- A senha tem de 8 a 128 caracteres e é guardada com hash Argon2id.
- A sessão dura 7 dias e fica em um cookie que o JavaScript da página não consegue ler (`HttpOnly`). Sair da
  conta apaga a sessão do banco.
- O login responde da mesma forma se o e-mail não existe ou se a senha está errada.
- Cadastro e login aceitam 10 tentativas por minuto para cada endereço IP.
- **Em produção, o cookie só funciona com HTTPS.** A exceção é `localhost`, para testes na própria máquina.
- Registrar ocorrência não exige conta, e a conta nunca é ligada a uma ocorrência.

Ainda não há recuperação de senha nem confirmação de e-mail, pois dependem de um serviço de envio de e-mail.

## Ocorrências

- Registrar não exige conta. Se a pessoa estiver logada, a API ignora a sessão.
- O banco guarda endereço, CEP, descrição e o ponto exato marcado no mapa. **Esses dados nunca saem pela API.**
- São públicos somente: tipo, bairro, município, data e posição arredondada para duas casas decimais, o que
  desloca o ponto em até cerca de 750 metros.
- A API aceita somente pontos dentro do retângulo que envolve o estado do Rio de Janeiro.
- Cada endereço IP pode registrar 5 ocorrências por minuto.
- Não há moderação: o registro aparece no mapa assim que é enviado.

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
