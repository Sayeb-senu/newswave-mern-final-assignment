# NewsWave — MERN News Portal

A full-stack news portal built with React, Vite, Tailwind CSS, Zustand, Node.js, Express, MongoDB and JWT authentication.

## Features
- Responsive homepage with featured and latest news
- News listing, category filtering, search and article details
- Register, login and JWT-protected routes
- Authenticated users can create, edit and delete their own articles
- User profile editing and contact form
- MongoDB persistence and Cloudinary-ready image URL support

## Project structure
- `client/` — React frontend
- `server/` — Express REST API

## Setup
See `client/README.md` and `server/README.md` for local setup and environment variables.

## Deployment
Deploy `server` to Render and `client` to Vercel. Configure the environment variables documented in each folder.

> Never commit real secrets. Use `.env.example` as a template.
