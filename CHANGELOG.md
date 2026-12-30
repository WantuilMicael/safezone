# Changelog

Todas as mudanças relevantes do projeto são registradas neste arquivo.
O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não lançado]

### Adicionado

- `docs/fluxo-de-trabalho.md` com o fluxo de branches, commits e documentação.
- `docs/roadmap.md` com as etapas da reestruturação.
- Este changelog.
- Ambiente Docker de desenvolvimento, com recarregamento automático, e de produção, com Nginx.
- `docs/docker.md` com as instruções de uso do Docker.
- `docs/arquitetura.md` com a estrutura de pastas, rotas e convenções.
- Layout único com cabeçalho e rodapé, e componente `Modal` compartilhado.
- Comandos `yarn typecheck` e `yarn lint`.
- Filtros por tipo, detalhes da ocorrência e zoom no mapa.
- Menu recolhido em telas pequenas.
- Aviso nos formulários que ainda não enviam dados.
- API em `backend/`, com Fastify, Prisma e PostgreSQL, e rotas de verificação de saúde.
- Banco de dados com as tabelas de usuários, ocorrências, notícias e mensagens de contato.
- Limite de requisições e cabeçalhos de segurança na API.
- `docs/backend.md` com a estrutura da API e do banco, e `.env.example` com a senha do banco de produção.
- Cadastro, login e saída da conta, com sessão em cookie protegido e senha com hash Argon2id.
- Nome do usuário e botão de sair no cabeçalho.
- Registro anônimo de ocorrências, com marcação do local em um mapa no formulário.
- Agrupamento de ocorrências próximas e destaque das áreas de alta incidência no mapa.
- Comando para publicar, corrigir e remover notícias.
- Envio de mensagens pelo Fale Conosco, e comando para ler e remover.
- Testes automatizados da API e das telas, com ambiente próprio em `compose.test.yaml`.
- Verificação automática de tipos, lint e testes a cada pull request.
- `docs/testes.md` com as instruções de uso.
- Moderação: ocorrências só aparecem no mapa e nos indicadores depois de aprovadas, com comandos para aprovar e recusar.
- Página de moderação, restrita a moderadores, e comando para dar e retirar essa permissão.
- Contatos de emergência das forças policiais do Rio de Janeiro na página inicial.
- Botão para mostrar e ocultar a senha nos campos de login e cadastro.
- Página para endereços inexistentes, que antes apareciam sem conteúdo.

### Alterado

- Branch de produção renomeada de `master` para `main`.
- Branch `developer` criada para homologação.
- `.gitignore` passa a ignorar a pasta `layout/` e todos os arquivos `.env`, exceto o exemplo.
- README atualizado com o estado atual do projeto e as instruções de configuração, e com nova imagem da tela inicial.
- Create React App substituído por Vite, e código convertido para TypeScript.
- Pastas e componentes reorganizados e com nomes padronizados em inglês.
- Comando `yarn start` substituído por `yarn dev`.
- Idioma e descrição da página, e nome e ícones do `manifest.json`, corrigidos.
- Telas e janelas refeitas conforme o novo layout, adaptadas a celular e tablet.
- Google Maps substituído por Leaflet com OpenStreetMap, que dispensa chave.
- Fale Conosco pede também o celular.
- Fontes servidas pelo próprio site.
- Front-end movido da raiz para `frontend/`.
- Docker Compose passa a executar site, API e banco. A versão de produção exige o arquivo `.env`.
- Logs de acesso deixam de registrar o IP dos visitantes.
- Mapa e indicadores usam os registros do banco. As ocorrências de exemplo foram removidas.
- Notícias passam a vir do banco, e a mais recente ganha destaque.
- Título do mapa, formulário, Motivação, Quem Somos e rodapé deixam de prometer publicação em tempo real.

### Corrigido

- Logo não carregava em Linux: `public/Logo.png` renomeado para `public/logo.png`.
- Classes CSS repetidas em arquivos diferentes foram unificadas.
- O rodapé podia ficar por cima do cabeçalho e da janela de login.
- O Fale Conosco recarregava a página e expunha os dados digitados na URL.
- Indicador "Eventos por habitantes" mostrava 1,4%. O valor agora é calculado: 0,01%.
- Janelas podem ser fechadas com Esc e prendem o foco do teclado.
- Campos de formulário associados aos seus rótulos.
- Textos com o caractere nulo causavam erro 500 na API. Agora são recusados como dados inválidos.

### Segurança

- React Router atualizado da versão 6.26.1 para a 7.18.8, que corrige falhas conhecidas.
- O log de erros do Nginx registrava o IP de alguns visitantes. Agora registra somente erros críticos.
- Páginas enviadas com cabeçalhos de segurança, como `Content-Security-Policy`.
- O limite de requisições passa a valer também para acessos recusados na moderação e para `/api/health/ready`.

### Removido

- `.env.local` deixa de ser versionado. O arquivo não continha chave válida.
- Dependências de teste e `web-vitals`, que não eram usadas. Os testes entram na etapa 7.
- Imagens antigas e sem uso de `public/`.
- Variável da chave do Google Maps.
