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
| 6 | `feat/auth` | Cadastro e login | Concluída |
| 6 | `feat/occurrences` | Registro de ocorrências, mapa e indicadores | Concluída |
| 6 | `feat/news` | Notícias vindas da API | Em homologação |
| 6 | `feat/contact` | Envio do Fale Conosco | Pendente |
| 7 | `test/ci-quality` | Testes integrados e CI | Pendente |

## Problemas conhecidos

- Recuperação de senha e Fale Conosco ainda não enviam dados. As telas avisam o usuário.
- Os registros de ocorrência são publicados sem moderação. O bairro e o município são texto livre e aparecem no mapa.
- Os textos e as imagens das notícias iniciais vieram do layout e não foram verificados. Devem ser conferidos antes da publicação.
- Endereços inexistentes mostram uma página sem conteúdo.

## Decisões tomadas

- Mapa: Leaflet com OpenStreetMap.
- Tom de vermelho: `#9F1F1F`, usado nas telas do layout.
- API com Fastify, acesso ao banco com Prisma, e código separado em `frontend/` e `backend/`.
- O local da ocorrência é marcado em um mapa no formulário, campo que não existe no layout. O público vê somente uma posição aproximada.
- Notícias publicadas por comando, pois o layout não tem área administrativa.
- Área de alta incidência: 3 ou mais registros na mesma área.
