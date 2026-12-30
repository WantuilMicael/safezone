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
| 6 | `feat/news` | Notícias vindas da API | Concluída |
| 6 | `feat/contact` | Envio do Fale Conosco | Concluída |
| 7 | `test/ci-quality` | Testes integrados e CI | Concluída |
| 8 | `feat/occurrence-moderation` | Aprovação das ocorrências antes da publicação, por comando | Concluída |
| 8 | `feat/moderation-page` | Tela restrita para moderadores | Concluída |
| 9 | `feat/emergency-contacts` | Contatos das forças policiais na página inicial | Concluída |
| 10 | `feat/password-visibility` | Botão para mostrar e ocultar a senha | Concluída |
| 11 | `feat/contact-city-state` | Cidade e estado no lugar do CEP no Fale Conosco | Concluída |
| 12 | `fix/security-review` | Revisão de erros e segurança | Concluída |
| 13 | `fix/real-time-texts` | Textos de acordo com a moderação, sem prometer tempo real | Concluída |
| 14 | `docs/home-screenshot` | Nova imagem da tela inicial no README | Em homologação |

## Problemas conhecidos

- A recuperação de senha ainda não está disponível. A tela avisa o usuário.
- Ninguém é avisado quando chega uma mensagem do Fale Conosco, e falta definir por quanto tempo guardá-las.
- Ninguém é avisado quando chega uma ocorrência para analisar, e falta definir por quanto tempo guardar as recusadas.
- Os textos e as imagens das notícias iniciais vieram do layout e não foram verificados. Devem ser conferidos antes da publicação.

## Decisões tomadas

- Mapa: Leaflet com OpenStreetMap.
- Tom de vermelho: `#9F1F1F`, usado nas telas do layout.
- API com Fastify, acesso ao banco com Prisma, e código separado em `frontend/` e `backend/`.
- O local da ocorrência é marcado em um mapa no formulário, campo que não existe no layout. O público vê somente uma posição aproximada.
- Notícias publicadas por comando, pois o layout não tem área administrativa.
- Fale Conosco pede cidade e estado no lugar do CEP, que está no layout.
- Mensagens do Fale Conosco guardadas no banco e lidas por comando.
- Ocorrências publicadas somente depois da aprovação de um moderador. Por isso, o site deixou de prometer informações "em tempo real", texto que está no layout.
- A tela de moderação não existe no layout e segue as cores, fontes e componentes dele. A permissão de moderador é dada por comando.
- Contatos de emergência na página inicial, seção que não existe no layout. Conferidos em 30/12/2026:
  - 197 e Delegacia Online: [site da Polícia Civil](https://www.policiacivil.rj.gov.br/), que também indica o endereço do site da Polícia Militar.
  - 191: [perguntas frequentes da PRF](https://www.gov.br/prf/pt-br/acesso-a-informacao/perguntas-frequentes-1).
  - (21) 2203-4000: [Superintendência da Polícia Federal no Rio](https://www.gov.br/pf/pt-br/acesso-a-informacao/institucional/quem-e-quem/superintendencias-e-delegacias/rio-de-janeiro/superintendencia-regional-no-rio-de-janeiro). O 194 não foi usado porque não consta nas páginas consultadas da Polícia Federal.
  - (21) 2253-1177 e 0300 253 1177: [Disque Denúncia](https://disquedenuncia.org.br/).
  - 190: [lista de telefones do Tribunal de Justiça do Rio](https://www.tjrj.jus.br/web/portal-da-infancia-e-juventude/idoso/telefones-importantes).
- Área de alta incidência: 3 ou mais registros na mesma área.
