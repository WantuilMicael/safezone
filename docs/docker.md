# Docker

O projeto roda em containers, sem precisar instalar Node, Yarn ou PostgreSQL na máquina.

| Serviço | Desenvolvimento | Produção |
|---|---|---|
| `web` | Vite, porta 3000 | Nginx, porta 8080 |
| `api` | Fastify com recarregamento automático | Fastify compilado |
| `db` | PostgreSQL 18 | PostgreSQL 18 |
| `migrate` | - | Aplica as migrações e encerra |

| Arquivo | Finalidade |
|---|---|
| `compose.yaml` | Ambiente de desenvolvimento |
| `compose.prod.yaml` | Versão de produção |
| `frontend/Dockerfile` e `backend/Dockerfile` | Construção das imagens |
| `frontend/nginx.conf` | Rotas, compressão, cache e repasse para a API |

## Desenvolvimento

```bash
docker compose up --build
```

Acesse <http://localhost:3000>. Para conferir a API: <http://localhost:3000/api/health/ready>.

Alterações no código do `frontend/` e do `backend/` aparecem automaticamente.

- Depois de mudar dependências ou arquivos de configuração, execute novamente com `--build`.
- Para encerrar: `docker compose down`. Os dados do banco são mantidos.
- Para apagar também os dados do banco: `docker compose down -v`.

A senha do banco de desenvolvimento está no `compose.yaml`. Ela serve somente para uso local, e o banco não
fica acessível fora do Docker.

## Produção

1. Copie o `.env.example` para `.env` e defina `POSTGRES_PASSWORD` com uma senha longa, só com letras e números.
2. Inicie:

   ```bash
   docker compose -f compose.prod.yaml up -d --build
   ```

3. Acesse <http://localhost:8080>.

- O `.env` não vai para o GitHub.
- Fora de `localhost`, o login exige que o site seja publicado com HTTPS.
- A senha é gravada quando o banco é criado. Mudar o `.env` depois não altera a senha do banco existente.
- O Nginx e a API rodam com usuários sem privilégios de administrador.
- Para encerrar: `docker compose -f compose.prod.yaml down`. **Não use `-v` em produção**, pois apaga os dados.
- Se houver outro servidor na frente do Nginx, como um balanceador HTTPS, configure o Nginx para receber o IP
  real do visitante. Sem isso, todos os visitantes dividem o mesmo limite de requisições.

### Cabeçalhos de segurança

O Nginx envia com as páginas os cabeçalhos de `frontend/security-headers.conf`. Eles limitam de onde o navegador
carrega conteúdo e impedem que outro site exiba o SafeZone dentro de uma moldura.

- Só são aceitos arquivos do próprio site e imagens do OpenStreetMap. **Para usar um serviço externo novo, inclua o
  endereço dele em `Content-Security-Policy`**, ou o navegador o bloqueará.
- Eles valem somente na versão de produção. Os testes das telas falham se algo do site for bloqueado.

### Logs do Nginx

O log de erros do Nginx sempre inclui o IP, por isso registra somente erros críticos. As demais falhas aparecem no log
de acesso, sem o IP, pelo código da resposta, como `502`.
