# Arquitetura do front-end

Aplicação React 18 com TypeScript, construída com Vite.

```text
index.html              Página que carrega a aplicação
public/                 Arquivos servidos sem processamento (imagens, ícone)
src/
  main.tsx              Ponto de entrada
  App.tsx               Componente raiz
  routes/               Rotas da aplicação
  layouts/MainLayout/   Cabeçalho e rodapé comuns a todas as páginas
  pages/                Uma pasta por página: Home, News, About, Contact
  components/           Componentes usados pelas páginas e layouts
  styles/global.css     Estilos globais
```

## Convenções

- Cada página ou componente tem uma pasta com `index.tsx` e um CSS de mesmo nome da pasta.
- Nomes de arquivos, componentes e variáveis são escritos em inglês. Textos exibidos ficam em português.
- Uma classe CSS é definida em um único arquivo.
- Janelas sobrepostas usam o componente `Modal`.
- Imagens de `public/` são referenciadas a partir da raiz: `/logo.png`.
- Nomes de arquivos diferenciam maiúsculas de minúsculas, pois o projeto roda em Linux no Docker.

## Rotas

| Caminho | Página |
|---|---|
| `/` | `Home` |
| `/noticias` | `News` |
| `/quemsomos` | `About` |
| `/faleconosco` | `Contact` |

## Variáveis de ambiente

| Variável | Uso |
|---|---|
| `VITE_GOOGLE_MAPS_API_KEY` | Chave da API JavaScript do Google Maps |

O Vite só expõe ao navegador as variáveis que começam com `VITE_`. Nunca use esse prefixo em senhas ou segredos.

## Verificações

```bash
docker compose run --rm web yarn typecheck
docker compose run --rm web yarn lint
```
