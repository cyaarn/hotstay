Setup Instructions for Local Testing

Clone or create the project directory with the files above.
Copy .env.example to .env and fill in values (use Stripe test keys, Hotelbeds placeholders).
Start Postgres: docker-compose up -d
Install dependencies: npm install
Setup Prisma: npx prisma generate and npx prisma migrate dev --name init
Seed data: npm run seed
Run dev server: npm run dev
Visit http://localhost:3000
Test flow: Search on homepage, view details, select rate, book (guest or login), pay with test card (4242...), see confirmation.
Admin: Login at /admin/login with admin@hotstay.com / adminpass, manage content.
To switch to API: Set USE_API=true in .env, add keys, restart