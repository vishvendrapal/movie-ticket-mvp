# Movie Ticket Booking - MVP (Next.js + Prisma + SQLite)

Quick MVP: browse movies, pick showtimes & seats, and make bookings (no real payments).

Stack
- Next.js (React)
- Prisma + SQLite
- API routes for backend logic
- Seed script to populate sample movies & showtimes

Prereqs
- Node.js 18+
- npm or yarn
- (Optional) GitHub repo for push & Vercel for deployment

Setup (local)
1. Copy .env.example to .env
   cp .env.example .env
2. Install dependencies
   npm install
3. Generate Prisma client and run migrations
   npx prisma generate
   npx prisma migrate dev --name init
4. Seed the database
   npm run seed
5. Run dev server
   npm run dev
6. Open http://localhost:3000

Notes about deployment to Vercel
- SQLite works locally but is not ideal for serverless environments (Vercel). For a simple demo you can deploy to Vercel (the DB will be created during build/migration if you configure properly), but for production prefer a hosted database (Postgres, PlanetScale, Supabase).
- If you want I can adapt the project to use a hosted Postgres for Vercel.

What I pushed / will push
- Next.js app with pages, components
- Prisma schema and seed script
- Simple booking API with conflict checking and persistent storage in SQLite

---