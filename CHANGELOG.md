# Changelog

Todas as mudanças relevantes do projeto são registradas neste arquivo.
O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não lançado]

### Adicionado

- `.env.example` com as variáveis de ambiente necessárias.
- `CLAUDE.md` com o contexto e as regras de trabalho do projeto.
- `docs/fluxo-de-trabalho.md` com o fluxo de branches, commits e documentação.
- `docs/roadmap.md` com as etapas da reestruturação.
- Este changelog.
- Ambiente Docker de desenvolvimento, com recarregamento automático, e de produção, com Nginx.
- `docs/docker.md` com as instruções de uso do Docker.

### Alterado

- Branch de produção renomeada de `master` para `main`.
- Branch `developer` criada para homologação.
- `.gitignore` passa a ignorar a pasta `layout/` e todos os arquivos `.env`, exceto o exemplo.
- README atualizado com o estado atual do projeto e as instruções de configuração.

### Corrigido

- Logo não carregava em Linux: `public/Logo.png` renomeado para `public/logo.png`.

### Removido

- `.env.local` deixa de ser versionado. O arquivo não continha chave válida.
