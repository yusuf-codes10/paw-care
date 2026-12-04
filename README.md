# 🐾 PawCare

> A clean, fast booking app for a vet clinic. Pick a service, choose a time, done. No accounts, no fuss.

**[→ Live Demo](https://your-pawcare-demo.vercel.app)**

![PawCare preview](./public/paw-care.png)

---

## What is PawCare?

PawCare is a demo booking app for a single veterinary clinic. Clients book an appointment in under a minute, with the price shown up front and a dedicated path for emergencies. The clinic owner gets a simple dashboard to confirm or decline requests.

It's built as a reusable skeleton: swap the services and the copy, and the same app works for a restaurant, a hotel, or any other appointment-based business.

## Features

- Home page with clinic info and clear booking calls to action
- Booking flow: choose a service (price shown), pick a date and time, enter pet details
- Emergency mode that skips scheduling and shows the clinic's phone number
- Booking confirmation page with a shareable code
- Admin dashboard to review, confirm, or decline appointments
- Light and dark mode
- No user accounts: clients just book, and the admin demo is one click away

## Tech Stack

This is a **single Nuxt app**. The pages and the API live in the same project.

```
paw-care/
├── app/            # Pages, components, and the API service layer
├── server/
│   ├── api/        # Nitro API routes
│   └── db/         # Drizzle schema, client, and seed script
├── shared/         # Zod schemas, types, and constants used by both sides
└── drizzle/        # Generated SQL migrations
```

| Layer | Technology |
|---|---|
| Runtime | Bun |
| Language | TypeScript |
| Framework | Nuxt (Vue 3) |
| UI | Nuxt UI, Tailwind CSS |
| API | Nitro server routes |
| Validation | Zod |
| Database | PostgreSQL + Drizzle ORM |
| Deployment | Vercel + Neon |

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) v1.0+
- A PostgreSQL database (local, or a free [Neon](https://neon.tech) project)

### Install dependencies

```bash
bun install
```

### Environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL=postgres://user:password@localhost:5432/pawcare
```

### Set up the database

```bash
bun run db:migrate   # create the tables
bun run db:seed      # add demo services and bookings
```

### Run locally

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | What it does |
|---|---|
| `bun run dev` | Start the dev server |
| `bun run db:generate` | Generate a migration from schema changes |
| `bun run db:migrate` | Apply migrations to the database |
| `bun run db:seed` | Reset and fill the demo data |
| `bun run db:studio` | Browse the database in Drizzle Studio |

## Deployment

Deployed on **Vercel** with a **Neon** Postgres database.

1. Import the repo in Vercel (Nuxt is detected automatically).
2. Add `DATABASE_URL` (use Neon's pooled connection string) in the project's environment variables.
3. Run `db:migrate` and `db:seed` once against the production database.

> **Note:** This is a demo with no authentication. The admin dashboard is open on purpose, and all data is fake, so please don't enter real personal information.
