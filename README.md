# SafeZone: Registro de Manchas Criminais

Aplicação web para registrar e visualizar manchas criminais em uma interface interativa e fácil de usar. O projeto foi criado como parte da iniciação científica da **Faculdade Candido Mendes**.

![Tela inicial do SafeZone](docs/images/home.webp)

*As ocorrências da imagem são exemplos, não registros reais.*

> **Em reestruturação.** O projeto está sendo transformado em uma aplicação full stack. Acompanhe as etapas no [roadmap](docs/roadmap.md).

## Tecnologias

- **React 18** e **TypeScript**, com **Vite**
- **React Router** para a navegação
- **Leaflet** com mapas do **OpenStreetMap**
- **Fastify** e **Prisma** na API, com banco **PostgreSQL**
- **Yarn** para gerenciar as dependências
- **Docker** para desenvolvimento e produção, com **Nginx** na versão de produção

## Funcionalidades

| Funcionalidade | Situação |
|---|---|
| API e banco de dados | Usados pelo login, ocorrências, notícias e Fale Conosco |
| Mapa e indicadores na página inicial | Funcionando, com os registros do banco |
| Contatos de emergência na página inicial | Disponível, com [conteúdo fixo](frontend/src/data/emergency-contacts.ts) |
| Notícias | Funcionando. A publicação é feita [por comando](docs/backend.md#notícias) |
| Página Quem Somos | Disponível, com conteúdo fixo |
| Registro de ocorrências | Funcionando, sem exigir login. A publicação depende de [aprovação](docs/backend.md#moderação), na página restrita a moderadores |
| Login e cadastro | Funcionando, exceto a recuperação de senha |
| Envio de mensagem pelo Fale Conosco | Funcionando. A leitura é feita [por comando](docs/backend.md#fale-conosco) |

## Pré-requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

## Como rodar

1. Clone o repositório e acesse a pasta:

   ```bash
   git clone https://github.com/WantuilMicael/safezone.git
   cd safezone
   ```

2. Inicie o projeto:

   ```bash
   docker compose up --build
   ```

3. Acesse <http://localhost:3000>.

A versão de produção e outros detalhes estão em [docs/docker.md](docs/docker.md).

## Documentação

- [Arquitetura](docs/arquitetura.md): estrutura de pastas, rotas e convenções
- [Backend](docs/backend.md): API, banco de dados e migrações
- [Docker](docs/docker.md): desenvolvimento e produção em containers
- [Testes](docs/testes.md): testes e verificação automática no GitHub
- [Fluxo de trabalho](docs/fluxo-de-trabalho.md): branches, commits e documentação
- [Roadmap](docs/roadmap.md): etapas da reestruturação e problemas conhecidos
- [Changelog](CHANGELOG.md): histórico de mudanças
