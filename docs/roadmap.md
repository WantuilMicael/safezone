# Roadmap da reestruturação

Objetivo: transformar o SafeZone em uma aplicação full stack, com front-end no novo
layout, API em Node.js com TypeScript, PostgreSQL e execução em Docker.

| Etapa | Branch | Entrega | Situação |
|---|---|---|---|
| 0 | - | Branches `main` e `developer` | Concluída |
| 1 | `chore/project-setup` | Configuração do repositório e documentação | Em homologação |
| 2 | `chore/docker-setup` | Aplicação atual rodando no Docker | Pendente |
| 3 | `refactor/vite-typescript` | Migração para Vite e TypeScript, nova estrutura de pastas | Pendente |
| 4 | `feat/new-layout` | Telas e modais conforme o novo layout | Pendente |
| 5 | `feat/api-base` | API e banco de dados | Pendente |
| 6 | `feat/auth` | Cadastro e login | Pendente |
| 6 | `feat/occurrences` | Registro de ocorrências, mapa e indicadores | Pendente |
| 6 | `feat/news` | Notícias vindas da API | Pendente |
| 6 | `feat/contact` | Envio do Fale Conosco | Pendente |
| 7 | `test/ci-quality` | Testes integrados e CI | Pendente |

## Problemas conhecidos

- Login, cadastro e registro de ocorrência ainda não têm ação.
- O Fale Conosco recarrega a página e expõe os dados digitados na URL.
- A logo não carrega em Linux: o código pede `logo.png` e o arquivo é `Logo.png`.
- O indicador "Eventos por habitantes" mostra 1,4%, mas os números exibidos resultam em cerca de 0,01%.

## Decisões pendentes

- Provedor do mapa: Google Maps ou Leaflet com OpenStreetMap (até a etapa 4).
- Tom de vermelho: `#8F1F1F` da paleta ou `#9F1F1F` das telas (até a etapa 4).
