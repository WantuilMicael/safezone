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
- `docs/arquitetura.md` com a estrutura de pastas, rotas e convenções.
- Layout único com cabeçalho e rodapé, e componente `Modal` compartilhado.
- Comandos `yarn typecheck` e `yarn lint`.

### Alterado

- Branch de produção renomeada de `master` para `main`.
- Branch `developer` criada para homologação.
- `.gitignore` passa a ignorar a pasta `layout/` e todos os arquivos `.env`, exceto o exemplo.
- README atualizado com o estado atual do projeto e as instruções de configuração.
- Create React App substituído por Vite, e código convertido para TypeScript.
- Pastas e componentes reorganizados e com nomes padronizados em inglês.
- Variável `REACT_APP_GOOGLE_MAPS_API_KEY` renomeada para `VITE_GOOGLE_MAPS_API_KEY`.
- Comando `yarn start` substituído por `yarn dev`.
- Idioma e descrição da página, e nome e ícones do `manifest.json`, corrigidos.

### Corrigido

- Logo não carregava em Linux: `public/Logo.png` renomeado para `public/logo.png`.
- Classes CSS repetidas em arquivos diferentes foram unificadas.
- O rodapé podia ficar por cima do cabeçalho e da janela de login.

### Removido

- `.env.local` deixa de ser versionado. O arquivo não continha chave válida.
- Dependências de teste e `web-vitals`, que não eram usadas. Os testes entram na etapa 7.
