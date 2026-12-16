# NewsWave API

## Local setup
Install Node.js 18+, create a MongoDB database (Atlas works), run `npm install` in this folder, copy `.env.example` to `.env`, configure MongoDB URI, a long random JWT secret and client URL, then run `npm run dev`.

## API
| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | /api/auth/register | Public | Register |
| POST | /api/auth/login | Public | Login |
| GET | /api/news | Public | List/search/filter |
| GET | /api/news/:id | Public | Details |
| GET | /api/news/mine | JWT | Own news |
| POST | /api/news | JWT | Create |
| PUT | /api/news/:id | JWT + owner | Update own |
| DELETE | /api/news/:id | JWT + owner | Delete own |
| PUT | /api/users/profile | JWT | Update profile |
| POST | /api/contact | Public | Contact form |
| GET | /api/health | Public | Health check |

Authenticated calls use `Authorization: Bearer <token>`.

## Render deployment
Set Root Directory `server`, Build Command `npm install`, Start Command `npm start`; add `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` (Vercel URL) and `NODE_ENV=production`. Ensure MongoDB Atlas network access allows the Render service.
