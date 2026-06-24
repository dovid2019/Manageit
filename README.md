# ManageIt — Property Management MVP

This repository contains a scaffold for ManageIt: a property management task/work-order system built with Next.js + Prisma.

What I added on branch `scaffold/nextjs-prisma`:
- Next.js app (TypeScript)
- Prisma schema and seed script
- Signup API + frontend signup page
- SendGrid email notification on new signup
- Docker Compose for local dev (Postgres, Redis, MinIO)

Quick start (local dev):

1. Copy `.env.example` to `.env` and fill values (Postgres URL, SendGrid key, etc.)
2. Start dev services:
   docker compose up -d
3. Install deps and generate Prisma client:
   npm install
   npx prisma generate
4. Run migrations and seed (ensure DATABASE_URL in .env points to docker postgres):
   npx prisma migrate dev --name init
   npm run prisma:seed
5. Start dev server:
   npm run dev

Open http://localhost:3000 and visit /signup to create an account. The ADMIN_NOTIFICATION_EMAIL will receive an email on new signup (configured via SENDGRID_API_KEY).

