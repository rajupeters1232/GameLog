# GameLog — Gerenciador de Coleção de Jogos e Backlog

Plataforma web full-stack desenvolvida com **Next.js (App Router + TypeScript)**, **Tailwind CSS**, **Prisma ORM**, **PostgreSQL (Neon)** e **NextAuth.js** para organização de coleção pessoal de jogos e backlog.

## Stack Tecnológica

- **Frontend & Backend:** Next.js + React + TypeScript
- **Estilização:** Tailwind CSS
- **Banco de Dados:** PostgreSQL (Neon Postgres)
- **ORM:** Prisma
- **Autenticação:** NextAuth.js (JWT) + `bcryptjs`
- **Validação:** Zod
- **Deploy:** Vercel

## Configuração Local

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Crie o arquivo `.env` a partir de `.env.example` e preencha `DATABASE_URL` e `NEXTAUTH_SECRET` (nunca envie `.env` para o GitHub):
   ```bash
   cp .env.example .env
   ```

3. Gere o Prisma Client e crie as tabelas no banco Neon:
   ```bash
   npx prisma migrate dev --name init
   ```

4. (Opcional) Popule o banco com o usuário administrador e títulos iniciais:
   ```bash
   npm run db:seed
   ```

5. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
