# NewsWave — MERN News Portal

A full-stack news portal built with React, Vite, Tailwind CSS, Zustand, Node.js, Express, MongoDB and JWT authentication.

## Features
- Responsive homepage with six featured news stories and category discovery
- Browse, search, filter and read full news articles
- Register/login with bcrypt password hashing and JWT authentication
- Protected user dashboard: publish, edit and delete your own articles
- Update profile and submit contact messages
- Security headers, API rate limiting and owner-only article mutations

## Project structure
- `client/` — React + Vite frontend
- `server/` — Express + Mongoose REST API

## Run locally
See [Client setup](client/README.md) and [Server setup](server/README.md). Copy each `.env.example` to `.env` and configure the values. Never commit real secrets.

## Deployment
1. Deploy `server` to Render with Root Directory `server`, Build Command `npm install`, Start Command `npm start`.
2. Add `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` (your Vercel frontend URL), and `NODE_ENV=production` to Render.
3. Deploy `client` to Vercel with Root Directory `client`, Build Command `npm run build`, Output Directory `dist`.
4. Set Vercel `VITE_API_URL` to your Render API URL ending in `/api`.
5. Configure MongoDB Atlas network access for your Render service.

Article images currently use image URLs supplied by the author. A Cloudinary upload integration can be added for managed uploads.
