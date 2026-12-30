# Testes e verificação automática

| Verificação | Ferramenta | O que cobre |
|---|---|---|
| Testes da API (`backend/tests/`) | Vitest | Regras de conta, moderação, ocorrências, notícias e contato, com um PostgreSQL de verdade |
| Testes das telas (`e2e/tests/`) | Playwright, no Chromium | Principais ações do visitante, na versão de produção do site |
| Tipos e lint | TypeScript e ESLint | Código do `frontend/` e do `backend/` |

O ambiente fica em `compose.test.yaml`, separado do desenvolvimento e da produção. O banco é temporário e fica na
memória: os testes nunca usam os seus dados.

## Executar na sua máquina

Testes da API:

```bash
docker compose -f compose.test.yaml build api-tests
docker compose -f compose.test.yaml run --rm api-tests
```

Testes das telas:

```bash
docker compose -f compose.test.yaml build web api migrate moderator e2e
docker compose -f compose.test.yaml run --rm e2e
```

Ao terminar, e antes de repetir os testes das telas, desligue o ambiente. Eles esperam um banco vazio:

```bash
docker compose -f compose.test.yaml down
```

A primeira construção baixa o navegador e pode levar alguns minutos. Quando um teste de tela falha, a imagem da tela
fica em `e2e/test-results/`.

## Verificação automática no GitHub

O arquivo `.github/workflows/ci.yml` executa tudo a cada pull request para `developer` ou `main`:

| Nome no GitHub | O que verifica |
|---|---|
| API | Tipos, lint, testes da API e se as migrações correspondem ao modelo do banco |
| Site | Tipos e lint do front-end |
| Browser | Testes das telas |

Quando os testes das telas falham, as imagens ficam disponíveis por 7 dias na página da execução, em "Artifacts".

### Impedir merge com falha

O GitHub mostra as falhas, mas só impede o merge se isso for ativado no repositório:

1. Acesse **Settings > Rules > Rulesets** e crie uma regra de branch (**New branch ruleset**).
2. Em **Enforcement status**, escolha **Active**.
3. Em **Target branches**, inclua `main` e `developer`.
4. Marque **Require status checks to pass** e adicione `API`, `Site` e `Browser`.
5. Salve.

## Escrever testes

- Toda funcionalidade nova ou correção deve ter um teste na mesma branch.
- Regras e validações são testadas na API. Os testes das telas cobrem somente os caminhos principais.
- Os testes das telas não acessam o OpenStreetMap: as imagens do mapa são simuladas.
- Os limites por IP valem nos testes das telas: 5 registros ou mensagens e 100 chamadas gerais por minuto. Cada
  página aberta faz de 3 a 4 chamadas, e os testes atuais usam a maior parte desse total.
