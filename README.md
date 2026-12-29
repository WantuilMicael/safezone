# SafeZone: Registro de Manchas Criminais

Aplicação web para registrar e visualizar manchas criminais em uma interface interativa e fácil de usar. O projeto foi criado como parte da iniciação científica da **Faculdade Candido Mendes**.

![Tela inicial do SafeZone](public/safezone.png)

> **Em reestruturação.** O projeto está sendo transformado em uma aplicação full stack. Acompanhe as etapas no [roadmap](docs/roadmap.md).

## Tecnologias

- **React 18** e **TypeScript**, com **Vite**
- **React Router** para a navegação
- **API do Google Maps** para o mapa
- **Yarn** para gerenciar as dependências
- **Docker** para desenvolvimento e produção, com **Nginx** na versão de produção

## Funcionalidades

| Funcionalidade | Situação |
|---|---|
| Mapa na página inicial | Disponível, requer chave do Google Maps |
| Páginas Notícias, Quem Somos e Fale Conosco | Disponíveis, com conteúdo fixo |
| Registro de ocorrências | Somente a tela |
| Login e cadastro | Somente a tela |
| Envio de mensagem pelo Fale Conosco | Somente a tela |

## Pré-requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

## Como rodar

1. Clone o repositório e acesse a pasta:

   ```bash
   git clone https://github.com/WantuilMicael/safezone.git
   cd safezone
   ```

2. Crie o arquivo de configuração e preencha a chave do Google Maps:

   ```bash
   cp .env.example .env.local
   ```

3. Inicie o projeto:

   ```bash
   docker compose up --build
   ```

4. Acesse <http://localhost:3000>.

A versão de produção e outros detalhes estão em [docs/docker.md](docs/docker.md).

## Documentação

- [Arquitetura](docs/arquitetura.md): estrutura de pastas, rotas e convenções
- [Docker](docs/docker.md): desenvolvimento e produção em containers
- [Fluxo de trabalho](docs/fluxo-de-trabalho.md): branches, commits e documentação
- [Roadmap](docs/roadmap.md): etapas da reestruturação e problemas conhecidos
- [Changelog](CHANGELOG.md): histórico de mudanças
