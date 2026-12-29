# Docker

O projeto roda em containers, sem precisar instalar Node ou Yarn na máquina.

| Arquivo | Finalidade |
|---|---|
| `Dockerfile` | Etapas de dependências, desenvolvimento, build e produção |
| `compose.yaml` | Ambiente de desenvolvimento |
| `compose.prod.yaml` | Versão de produção, servida pelo Nginx |
| `docker/nginx.conf` | Rotas, compressão e cache da versão de produção |
| `.dockerignore` | Permite enviar à imagem somente os arquivos necessários |

## Configuração

Crie o `.env.local` a partir do `.env.example` e preencha a chave do Google Maps.
Sem a chave, o site funciona, mas o mapa mostra uma mensagem de erro.

## Desenvolvimento

```bash
docker compose up --build
```

Acesse <http://localhost:3000>. Alterações em `src/`, `public/` e `index.html` aparecem automaticamente.

- Depois de mudar dependências ou arquivos de configuração da raiz, execute novamente com `--build`.
- Depois de mudar o `.env.local`, execute `docker compose up` novamente.
- Para encerrar: `docker compose down`.

## Produção

```bash
docker compose --env-file .env.local -f compose.prod.yaml up -d --build
```

Acesse <http://localhost:8080>.

- A chave do Google Maps é gravada no build. Se ela mudar, gere a imagem novamente.
- Essa chave fica visível no navegador. Restrinja-a por domínio no Google Cloud.
- O Nginx roda com um usuário sem privilégios de administrador.
- Para encerrar: `docker compose -f compose.prod.yaml down`.
