# TRAVELIA

A Persian-language travel agency demo built with Vue 3, Vite, Express, and JSON-file persistence.

> Learning/demo project only. Do not use it to process real customer data or payments.

## Requirements
- Node.js 20.6+
- npm

## Run locally

### Backend
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
The API runs on `http://localhost:4000`; health check: `http://localhost:4000/api/health`.

### Frontend
In another terminal:
```bash
cd client
npm install
npm run dev
```
Vite normally serves the app at `http://localhost:5173`.

For deployment, set `VITE_API_BASE_URL` to the backend API base URL before building the frontend.

## Environment variables

Copy `server/.env.example` to `server/.env` and set a unique `JWT_SECRET`, allowed `CORS_ORIGINS`, and (optionally) admin credentials. Never commit `.env` or real credentials.

## Demo limitations
- JSON files are used for persistence; this is not a production database.
- No payment processing or live airline/hotel inventory is implemented.
- Uploads are stored on the backend filesystem.
- The in-memory rate limiter is intended only for a single-process demo.
- Use HTTPS and a persistent database/storage service before any real deployment.

## Security
- No default administrator password is included.
- The administrator is created only when `ADMIN_EMAIL` and a strong `ADMIN_PASSWORD` (12+ characters) are configured.
- Uploaded images are limited by size and accepted MIME type; MIME checks alone are not a complete file-content validation strategy.
