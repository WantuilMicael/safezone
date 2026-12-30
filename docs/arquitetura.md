# Arquitetura

| Pasta | Conteúdo |
|---|---|
| `frontend/` | Aplicação React 18 com TypeScript, construída com Vite |
| `backend/` | API Fastify com Prisma e PostgreSQL. Veja [backend.md](backend.md) |
| `e2e/` | Testes das telas. Veja [testes.md](testes.md) |
| `docs/` | Documentação |

Cada pasta tem suas próprias dependências. O Docker Compose, na raiz, executa tudo junto.
O restante deste documento trata do front-end, e os caminhos são relativos a `frontend/`.

```text
index.html              Página que carrega a aplicação
public/                 Arquivos servidos sem processamento (imagens, ícone)
src/
  main.tsx              Ponto de entrada
  App.tsx               Componente raiz
  routes/               Rotas da aplicação
  layouts/MainLayout/   Cabeçalho e rodapé comuns a todas as páginas
  pages/                Uma pasta por página: Home, News, About, Contact, Moderation, NotFound
  components/           Componentes usados pelas páginas e layouts
  contexts/             Dados compartilhados entre telas, como o usuário logado e as ocorrências
  hooks/                Busca de dados usada por mais de uma página
  services/             Chamadas à API
  data/                Valores fixos, como a população do estado e os contatos de emergência
  styles/              Estilos compartilhados
  utils/                Funções de formatação
```

## Convenções

- Cada página ou componente tem uma pasta com `index.tsx` e um CSS de mesmo nome da pasta.
- Nomes de arquivos, componentes e variáveis são escritos em inglês. Textos exibidos ficam em português.
- Uma classe CSS é definida em um único arquivo.
- Cores, espaçamentos e fontes vêm das variáveis de `styles/tokens.css`.
- Estilos usados em vários lugares, como botões, cartões e campos, ficam em `styles/ui.css`. Textos usam as classes de `styles/typography.css`.
- Ícones vêm da biblioteca `react-icons`, conjunto Material Design.
- Janelas sobrepostas usam o componente `Modal`.
- As telas chamam a API pelas funções de `services/`, nunca com `fetch` direto.
- Imagens de `public/` são referenciadas a partir da raiz: `/logo.png`.
- Nomes de arquivos diferenciam maiúsculas de minúsculas, pois o projeto roda em Linux no Docker.

## Rotas

| Caminho | Página |
|---|---|
| `/` | `Home` |
| `/noticias` | `News` |
| `/quemsomos` | `About` |
| `/faleconosco` | `Contact` |
| `/moderacao` | `Moderation`, com conteúdo somente para moderadores |
| Qualquer outro | `NotFound` |

## Imagens do mapa

Os mapas usam Leaflet, pelo componente `MapTiles`, com imagens do servidor público do OpenStreetMap. Não é preciso chave.

- O crédito ao OpenStreetMap é obrigatório e deve continuar visível.
- O servidor público tem [política de uso](https://operations.osmfoundation.org/policies/tiles/) e não é indicado para grande volume de acessos. Se o site crescer, será preciso contratar um provedor.
- O navegador do visitante se conecta ao OpenStreetMap para baixar o mapa.

## Dados fixos

| Arquivo | Conteúdo |
|---|---|
| `data/statistics.ts` | População do estado, usada no cálculo do percentual |
| `data/emergency-contacts.ts` | Telefones e links das forças policiais, mostrados na página inicial. Confirme em fonte oficial antes de mudar |

## Tamanhos de tela

| Largura | Comportamento |
|---|---|
| Até 767 px | Uma coluna, com menu recolhido |
| A partir de 768 px | Menu completo e cartões em três colunas |
| A partir de 1024 px | Notícias e Fale Conosco em duas colunas |

## Verificações

```bash
docker compose exec web yarn typecheck
docker compose exec web yarn lint
```

## Mapa e indicadores

- `OccurrencesProvider` busca as ocorrências aprovadas e o total do ano ao abrir o site e a cada minuto.
- A API arredonda as posições. Registros próximos ficam na mesma posição e viram um único marcador.
- A área é de alta incidência (vermelha) com 3 ou mais registros. Com menos, é um alerta local (azul). A contagem
  considera o filtro escolhido.
- O percentual é o total de ocorrências do ano dividido pela população do estado.
