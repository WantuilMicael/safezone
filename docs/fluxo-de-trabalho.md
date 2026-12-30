# Fluxo de trabalho

## Branches

| Branch | Finalidade |
|---|---|
| `main` | Produção |
| `developer` | Homologação |
| `<tipo>/<descrição>` | Uma modificação, sempre criada a partir da `main` |

Exemplos: `feat/new-layout`, `fix/map-loading`, `docs/setup-guide`.

## Passo a passo

1. Atualizar a `main` e criar a branch:

   ```bash
   git switch main
   git pull
   git switch -c feat/minha-mudanca
   ```

2. Implementar a mudança e atualizar a documentação na mesma branch.
3. Abrir um pull request da branch para `developer`, conferir a [verificação automática](testes.md) e homologar.
4. Depois de aprovada, abrir um pull request da **mesma branch** para `main`.

A branch da modificação só deve ser apagada depois de entrar na `main`.
Como a próxima branch nasce da `main`, uma etapa que depende de outra só começa
quando a anterior já estiver em produção.

## Commits

O projeto usa [Conventional Commits](https://www.conventionalcommits.org/pt-br/), com mensagens em inglês:

```text
<type>(<scope>): <description>
```

Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore` e `perf`.

## Documentação

Toda modificação deve:

- registrar o que mudou na seção "Não lançado" do `CHANGELOG.md`;
- atualizar o `README.md` se mudar a forma de instalar, configurar ou executar;
- atualizar ou criar um documento em `docs/` se mudar arquitetura, API ou banco de dados;
- marcar a etapa correspondente em `docs/roadmap.md`, quando houver.

## Arquivos que não vão para o GitHub

- `layout/`: referência visual das telas, mantida somente na máquina local.
- `.env*`: configurações e senhas. Somente o `.env.example`, sem os valores, é versionado.
