# Todo API

API REST para gerenciar uma lista de tarefas (Todos), feita com Node.js, Express, TypeScript e Prisma, usando PostgreSQL como banco de dados.

Projeto de estudo do curso DevQuest. O front-end em React que consome esta API está em outro repositório (`todo-front`).

## Tecnologias

- Node.js
- Express 5
- TypeScript
- Prisma ORM (6.19.3)
- PostgreSQL
- CORS e dotenv

## Rotas

| Método | Rota | Descrição | Sucesso | Erros |
|---|---|---|---|---|
| `POST` | `/todos` | Cadastra uma tarefa | `201` | `400`, `500` |
| `GET` | `/todos` | Lista todas as tarefas (ordenadas por `id`) | `200` | `500` |
| `PATCH` | `/todos/:id` | Atualiza o status (`done`) de uma tarefa | `200` | `400`, `404`, `500` |
| `DELETE` | `/todos/:id` | Remove uma tarefa | `200` | `400`, `404`, `500` |

### Formato de uma tarefa

```json
{
  "id": 1,
  "title": "Estudar Prisma",
  "done": false
}
```

### Exemplos

**Cadastrar** (`done` é opcional e vale `false` por padrão):

```http
POST /todos
Content-Type: application/json

{ "title": "Estudar Prisma" }
```

**Atualizar o status** (`done` é obrigatório e precisa ser booleano):

```http
PATCH /todos/1
Content-Type: application/json

{ "done": true }
```

**Remover:**

```http
DELETE /todos/1
```

### Validações e erros

| Situação | Status |
|---|---|
| `title` ausente, vazio ou que não é texto | `400` |
| `done` que não é booleano | `400` |
| `id` da URL que não é número | `400` |
| Tarefa inexistente (`PATCH` e `DELETE`) | `404` |
| Falha inesperada (por exemplo, banco fora do ar) | `500` |

## Como rodar

**Pré-requisitos:** Node.js e um PostgreSQL em execução.

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/alanborgesdev/todo-api.git
   cd todo-api
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie um arquivo `.env` na raiz com a URL do seu banco:

   ```env
   DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/todoapi?schema=public"
   ```

4. Crie a tabela e gere o Prisma Client:

   ```bash
   npx prisma migrate dev
   ```

5. Inicie o servidor:

   ```bash
   npm run dev
   ```

A API fica disponível em `http://localhost:3000`.

> O CORS está configurado para o front-end em `http://localhost:5173`.

## Estrutura

```
todo-api/
├── prisma/
│   ├── migrations/     # histórico do banco
│   └── schema.prisma   # model Todo
├── src/
│   └── server.ts       # servidor e rotas
├── package.json
└── tsconfig.json
```

## Aprendizados

- Planejar cada rota antes de codar: entrada, validações e status HTTP de cada saída.
- Diferença entre erro do cliente (`4xx`) e do servidor (`5xx`).
- Migrations com Prisma e variáveis de ambiente com `dotenv`.
- Configuração de CORS para integrar com o front-end.
