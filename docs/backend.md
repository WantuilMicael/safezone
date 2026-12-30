# Backend

API em Node.js com TypeScript, Fastify e Prisma, com banco PostgreSQL 18.

```text
backend/
  prisma/
    schema.prisma       Modelo do banco
    migrations/         Mudanças do banco, em ordem
  src/
    server.ts           Inicia e encerra o servidor
    app.ts              Monta a aplicação: plugins e rotas
    config/env.ts       Lê e valida as variáveis de ambiente
    database.ts         Cria a conexão com o banco
    plugins/            Acesso ao banco nas rotas, tratamento de erros e recusa do caractere nulo
    routes/             Rotas da API
    services/           Regras de senha, sessão, moderadores, ocorrências, notícias e contato
    scripts/            Comandos executados no terminal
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
| GET | `/api/occurrences` | `200` com as 500 ocorrências aprovadas mais recentes, só com dados públicos |
| POST | `/api/occurrences` | `204`, com a ocorrência guardada para análise |
| GET | `/api/statistics` | `200` com o ano atual e o total de ocorrências aprovadas do ano |
| GET | `/api/moderation/occurrences` | `200` com até 50 ocorrências e o total. Aceita `?status=`: `PENDING` (padrão), `APPROVED` ou `REJECTED` |
| PATCH | `/api/moderation/occurrences/:id` | `204`, com a ocorrência aprovada ou recusada. `409` se ela já não está na situação informada |
| GET | `/api/news` | `200` com as notícias mais recentes. Aceita `?limit=`, de 1 a 50 |
| POST | `/api/contact` | `204`, com a mensagem do Fale Conosco guardada |

As rotas de moderação respondem `401` sem login e `403` para contas sem permissão de moderador.

O navegador acessa a API pelo mesmo endereço do site, no caminho `/api`. O Vite, em desenvolvimento,
e o Nginx, em produção, repassam as chamadas. A API e o banco não ficam expostos fora do Docker.

Erros têm sempre o mesmo formato. Detalhes de erros internos ficam somente no log:

```json
{ "statusCode": 404, "message": "Recurso não encontrado." }
```

## Banco de dados

| Tabela | Conteúdo |
|---|---|
| `users` | Usuários, com a permissão de moderador. A senha é guardada somente como hash |
| `sessions` | Sessões abertas. Guarda somente o hash do código de acesso |
| `occurrences` | Ocorrências registradas, com a situação: pendente, aprovada ou recusada |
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
- Os campos de senha têm um botão para mostrar e ocultar o texto, que começa sempre oculto.
- A sessão dura 7 dias e fica em um cookie que o JavaScript da página não consegue ler (`HttpOnly`). Sair da
  conta apaga a sessão do banco.
- O login responde da mesma forma se o e-mail não existe ou se a senha está errada.
- Cadastro e login aceitam 10 tentativas por minuto para cada endereço IP.
- **Em produção, o cookie só funciona com HTTPS.** A exceção é `localhost`, para testes na própria máquina.
- Registrar ocorrência não exige conta, e a conta nunca é ligada a uma ocorrência.

Ainda não há recuperação de senha nem confirmação de e-mail, pois dependem de um serviço de envio de e-mail.

## Ocorrências

- Registrar não exige conta. Se a pessoa estiver logada, a API ignora a sessão.
- O banco guarda endereço, CEP, descrição e o ponto exato marcado no mapa. **Endereço, CEP e ponto exato nunca saem
  pela API.** A descrição é enviada somente a moderadores.
- São públicos somente: tipo, bairro, município, data e posição arredondada para duas casas decimais, o que
  desloca o ponto em até cerca de 750 metros.
- A API aceita somente pontos dentro do retângulo que envolve o estado do Rio de Janeiro.
- Cada endereço IP pode registrar 5 ocorrências por minuto.
- O registro só aparece no mapa e nos indicadores depois de aprovado.

### Moderação

Toda ocorrência entra como pendente. **Ninguém é avisado quando chega uma nova**: é preciso consultar a lista.

A análise é feita na página `/moderacao`, que aparece no menu somente para moderadores. Não há limite de contas de
moderador, e não fica registrado quem tomou cada decisão.

#### Dar e retirar a permissão

A permissão é dada somente por comando, nunca pelo site. A pessoa precisa antes criar a conta dela no site.

| Ação | Comando |
|---|---|
| Ver os moderadores | `docker compose exec api yarn moderators list` |
| Dar a permissão | `docker compose exec api yarn moderators add <e-mail>` |
| Retirar a permissão | `docker compose exec api yarn moderators remove <e-mail>` |

- **Confirme com a pessoa que a conta é dela.** O site não confirma o e-mail no cadastro, então alguém pode ter
  criado a conta com o e-mail de outra pessoa. O comando mostra o nome e a data de criação da conta.
- A mudança vale na hora, sem sair da conta. O link do menu aparece depois de recarregar a página.

#### Analisar pelo terminal

| Ação | Comando |
|---|---|
| Ver as pendentes, da mais antiga para a mais recente | `docker compose exec api yarn occurrences pending` |
| Aprovar | `docker compose exec api yarn occurrences approve <id>` |
| Recusar | `docker compose exec api yarn occurrences reject <id>` |
| Ver as aprovadas ou as recusadas | `docker compose exec api yarn occurrences approved` ou `rejected` |

Em produção, troque `docker compose exec api yarn occurrences` por
`docker compose -f compose.prod.yaml exec api node dist/scripts/occurrences.js`. Faça o mesmo com `moderators`.

#### O que o moderador vê e decide

- O moderador vê tipo, descrição, bairro, município, data e posição aproximada. Endereço, CEP e ponto exato
  continuam ocultos.
- As rotas de moderação têm limite próprio, de 300 chamadas por minuto para cada endereço IP. As
  recusadas por falta de permissão também contam.
- A decisão pode ser mudada: basta aprovar uma recusada ou recusar uma aprovada.
- Recusar não apaga o registro. O prazo de guarda das recusadas ainda não foi definido.
- O bairro e o município aparecem no mapa como foram escritos. Confira-os antes de aprovar.

## Notícias

O site mostra as notícias da mais recente para a mais antiga, e a primeira ganha destaque. A página inicial mostra
as 3 mais recentes. Não há tela para publicar: isso é feito por comando, com um arquivo JSON.

### Publicar ou corrigir

1. Coloque a imagem em `frontend/public/images/`, de preferência em WebP, na proporção 16:9.
2. Crie o arquivo `noticia.json`, salvo em UTF-8:

   ```json
   {
     "slug": "titulo-curto-da-noticia",
     "category": "Legislação",
     "title": "Título da notícia",
     "summary": "Resumo exibido na página inicial.",
     "content": "Primeiro parágrafo.\n\nSegundo parágrafo.",
     "imageUrl": "/images/arquivo.webp",
     "imageAlt": "Descrição da imagem para quem não a vê",
     "publishedAt": "2026-01-31"
   }
   ```

   Todos os campos são obrigatórios. Use `\n\n` para separar parágrafos.
   O `slug` identifica a notícia: publicar de novo com o mesmo `slug` substitui a anterior.

3. Publique no ambiente de desenvolvimento:

   ```bash
   docker compose cp noticia.json api:/tmp/noticia.json
   docker compose exec api yarn news publish /tmp/noticia.json
   ```

   Em produção:

   ```bash
   docker compose -f compose.prod.yaml cp noticia.json api:/tmp/noticia.json
   docker compose -f compose.prod.yaml exec api node dist/scripts/news.js publish /tmp/noticia.json
   ```

Em produção, uma imagem nova só aparece depois de reconstruir o site com `--build`.

### Remover

```bash
docker compose exec api yarn news remove titulo-curto-da-noticia
```

Em produção, use `node dist/scripts/news.js remove` no lugar de `yarn news remove`. A remoção é definitiva.

As três notícias iniciais são incluídas pela migração `add_initial_news`, uma única vez. Se forem alteradas ou
removidas, não voltam.

## Fale Conosco

As mensagens ficam somente no banco. A API não tem rota para lê-las, e **ninguém é avisado quando chega uma
mensagem**: é preciso consultar de tempos em tempos.

| Ação | Desenvolvimento | Produção |
|---|---|---|
| Ler as 50 mais recentes | `docker compose exec api yarn contact list` | `docker compose -f compose.prod.yaml exec api node dist/scripts/contact.js list` |
| Remover uma mensagem | `docker compose exec api yarn contact remove <id>` | `docker compose -f compose.prod.yaml exec api node dist/scripts/contact.js remove <id>` |

- A remoção é definitiva. O `id` aparece na listagem.
- Celular, cidade e estado são opcionais.
- Nome, e-mail, celular, cidade e estado são dados pessoais. O formulário informa que são usados somente para responder.
- O prazo de guarda ainda não foi definido. Até lá, as mensagens ficam no banco até serem removidas.
- Cada endereço IP pode enviar 5 mensagens por minuto.

## Variáveis de ambiente

O Docker Compose já define as variáveis necessárias.

| Variável | Obrigatória | Padrão |
|---|---|---|
| `DATABASE_URL` | Sim | - |
| `PORT` | Não | `3333` |
| `LOG_LEVEL` | Não | `info` |

## Segurança e privacidade

- Limite de 100 requisições por minuto para cada endereço IP. Somente `/api/health` não conta.
- Textos com o caractere nulo, que o PostgreSQL não aceita, são recusados com `400`.
- Cabeçalhos de segurança pelo `@fastify/helmet`. Os das páginas estão em [docker.md](docker.md#cabeçalhos-de-segurança).
- Os logs da API e do Nginx não registram o endereço IP dos visitantes.
- Em produção, a API roda com um usuário sem privilégios.

## Versão do Prisma

`prisma`, `@prisma/client` e `@prisma/adapter-pg` devem ter sempre a mesma versão. O projeto usa a 7.10.1,
pois o cliente da versão 8 ainda não havia sido publicado.

## Verificações

```bash
docker compose exec api yarn typecheck
docker compose exec api yarn lint
```
