# RentMe - Property Sale & Rentals Marketplace

Production-style full-stack property marketplace built with **Next.js App Router + TypeScript + Tailwind + Prisma + Auth.js + Nodemailer + Cloudinary/local uploads**.

## Features
- Auth: register, login, logout, forgot/reset password, protected dashboard, role-based admin access.
- Property management: create/edit/delete, image uploads (max 10), amenities, listing statuses.
- Search & filters: keyword, location, type, price, sort, pagination with URL params.
- Property details: gallery, map (OpenStreetMap + Leaflet), amenities, inquiry form, similar listings, favorites.
- Email workflows: inquiry notifications/confirmations, listing submission and status updates.
- Dashboards:
  - User: listings, favorites, profile, inquiry messages.
  - Admin: users, properties moderation, inquiries, stats API.

## Tech stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM + SQLite (default)
- NextAuth/Auth.js (credentials)
- Nodemailer SMTP
- Cloudinary (optional, local upload fallback)
- React Hook Form + Zod

## Quick start
```bash
cp .env.example .env
ls package.json
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

Open: `http://localhost:3000`

## Seed credentials
- Admin: `admin@rentme.local` / `Password123!`
- Owner: `owner@rentme.local` / `Password123!`

## SMTP setup
Set these env variables:
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`

When configured, the app sends:
- forgot-password reset link
- inquiry email to property owner
- inquiry confirmation to visitor
- new listing notification to admins
- listing approval/rejection notifications

## Image upload setup
### Option A: Cloudinary (recommended free tier)
Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
Uploads go to Cloudinary and store secure URLs.

### Option B: local upload
Leave Cloudinary vars empty.
Images are saved into `public/uploads` and served locally.

## Key scripts
- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run prisma:migrate` - run migrations
- `npm run prisma:seed` - seed sample data

## Notes
- SQLite is default free local DB. PostgreSQL can be used by changing `DATABASE_URL` and Prisma datasource provider.
- All major flows are implemented with real logic (no placeholder handlers).
- `react-leaflet` is pinned to `^5.0.0` for React 19 compatibility.
