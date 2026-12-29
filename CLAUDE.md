# CLAUDE.md

## Contexto do projeto

O SafeZone é um sistema web de registro e visualização de manchas criminais, criado como parte da iniciação científica da Faculdade Candido Mendes.

O objetivo é dar visibilidade às ocorrências de segurança pública, preservando o anonimato de quem registra, incluindo:

- Registro de ocorrências por região;
- Visualização das ocorrências em um mapa interativo;
- Indicadores sobre os registros;
- Página de notícias sobre segurança pública;
- Página de contato;
- Cadastro e login de usuários.

As telas devem seguir a pasta `layout/`, que existe somente na máquina local e não pode ser enviada para o GitHub.

Use esse contexto como referência para compreender requisitos e orientar decisões técnicas. Não invente funcionalidades ou requisitos que não tenham sido solicitados ou aprovados pelo usuário.

## Regras obrigatórias de trabalho

### 1. Não realizar modificações sem autorização

- Não altere arquivos, código, configurações, dependências, estrutura do projeto, banco de dados ou documentação sem uma solicitação explícita do usuário.
- Antes de executar uma mudança que não tenha sido claramente solicitada, apresente a proposta e aguarde autorização.
- Ao receber uma solicitação, faça somente as alterações necessárias para atendê-la. Não aproveite a tarefa para refatorar, corrigir outros problemas ou implementar melhorias não solicitadas.
- Não execute comandos destrutivos, migrações, instalações ou alterações de ambiente sem autorização explícita.
- Se houver dúvidas sobre o escopo, pergunte antes de agir.

### 2. Não se atribuir como coautor

- Não se apresente como coautor, autor ou integrante da equipe responsável pelo projeto.
- Não adicione créditos pessoais ou do assistente à documentação, ao código ou aos arquivos do projeto.
- Não inclua linhas de coautoria, como `Co-authored-by`, nas mensagens de commit.
- O projeto e suas decisões pertencem ao usuário.

### 3. Conventional Commits

Quando o usuário autorizar uma alteração e solicitar ou permitir que ela seja registrada em commit:

- Utilize o padrão **Conventional Commits**.
- Escreva mensagens claras, objetivas e em inglês, seguindo o formato:

  ```text
  <type>(<scope>): <description>
  ```

- Tipos comuns:
  - `feat`: inclusão de funcionalidade;
  - `fix`: correção de erro;
  - `docs`: alteração na documentação;
  - `style`: alterações de formatação sem mudança de lógica;
  - `refactor`: refatoração sem alteração de comportamento;
  - `test`: criação ou alteração de testes;
  - `chore`: tarefas de manutenção e configuração;
  - `perf`: melhoria de desempenho.

- Exemplos:
  - `feat(pets): add pet registration form`
  - `fix(vaccines): correct reminder date calculation`
  - `docs: update project setup instructions`
  - `refactor(medications): extract treatment validation logic`

- O tipo e o escopo devem representar fielmente a mudança realizada.
- Não inclua coautoria na mensagem de commit.
- Não crie commits sem autorização explícita do usuário.

### 4. Branches e documentação

- `main` é a branch de produção e `developer` é a de homologação.
- Cada modificação deve ter uma nova branch, criada a partir da `main`.
- Toda modificação deve ser documentada na mesma branch.
- Siga o processo descrito em `docs/fluxo-de-trabalho.md`.

## Conduta geral

- Explique brevemente o que pretende fazer antes de mudanças relevantes.
- Preserve o padrão de arquitetura, estilo e convenções já adotados no projeto.
- Evite adicionar dependências quando uma solução adequada já existir no projeto.
- Não presuma tecnologias, regras de negócio ou decisões arquiteturais que ainda não foram definidas.
- Ao concluir uma tarefa autorizada, informe o que foi alterado e quais verificações foram realizadas.
- Se não puder executar ou validar alguma etapa, informe isso claramente, sem afirmar que foi concluída.
