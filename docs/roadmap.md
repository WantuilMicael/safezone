# Roadmap da reestruturação

Objetivo: transformar o SafeZone em uma aplicação full stack, com front-end no novo
layout, API em Node.js com TypeScript, PostgreSQL e execução em Docker.

| Etapa | Branch | Entrega | Situação |
|---|---|---|---|
| 0 | - | Branches `main` e `developer` | Concluída |
| 1 | `chore/project-setup` | Configuração do repositório e documentação | Concluída |
| 2 | `chore/docker-setup` | Aplicação atual rodando no Docker | Concluída |
| 3 | `refactor/vite-typescript` | Migração para Vite e TypeScript, nova estrutura de pastas | Concluída |
| 4 | `feat/new-layout` | Telas e modais conforme o novo layout | Concluída |
| 5 | `feat/api-base` | API e banco de dados | Concluída |
| 6 | `feat/auth` | Cadastro e login | Em homologação |
| 6 | `feat/occurrences` | Registro de ocorrências, mapa e indicadores | Pendente |
| 6 | `feat/news` | Notícias vindas da API | Pendente |
| 6 | `feat/contact` | Envio do Fale Conosco | Pendente |
| 7 | `test/ci-quality` | Testes integrados e CI | Pendente |

## Problemas conhecidos

- Recuperação de senha, registro de ocorrência e Fale Conosco ainda não enviam dados. As telas avisam o usuário.
- As ocorrências do mapa são exemplos do layout e devem ser substituídas por dados reais antes da publicação.
- Endereços inexistentes mostram uma página sem conteúdo.

## Decisões tomadas

- Mapa: Leaflet com OpenStreetMap.
- Tom de vermelho: `#9F1F1F`, usado nas telas do layout.
- API com Fastify, acesso ao banco com Prisma, e código separado em `frontend/` e `backend/`.
