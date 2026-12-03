# TRAVELIA

A Persian-language travel agency demo built with Vue 3, Vite, Express, and JSON-file persistence.

> This repository is a learning/demo project. Do not use it to process real customer data or payments.

## Requirements
- Node.js 20.6 or newer
- npm

## Run locally

### 1. Backend
```bash
cd server
cp .env.example .env
```
Edit `.env` and set a unique `JWT_SECRET`. To enable the admin account, set `ADMIN_EMAIL` and a strong `ADMIN_PASSWORD` (at least 12 characters).

```bash
npm install
npm run dev
```
The API runs on `http://localhost:4000`. Health check: `http://localhost:4000/api/health`.

### 2. Frontend
In a second terminal:
```bash
cd client
npm install
npm run dev
```
Vite prints the local frontend URL (normally `http://localhost:5173`).

For a deployed frontend, set `VITE_API_BASE_URL` to the backend API base URL before building, for example `https://api.example.com/api`.

## Environment variables

See `server/.env.example`. Never commit `.env` files or real credentials.

## Demo limitations
- JSON files are used for persistence; this is not a production database.
- No payment processing, live airline/hotel inventory, or SMS verification is implemented.
- Uploads are stored on the backend filesystem.
- Configure `CORS_ORIGINS`, `JWT_SECRET`, and admin credentials before any deployment.
- The in-memory rate limiter is suitable only for a single-process demo; use a shared store and a reverse proxy for production.

## Security notes
- No default administrator password is shipped.
- The administrator is created only when `ADMIN_EMAIL` and a strong `ADMIN_PASSWORD` are supplied.
- Use HTTPS in deployment and rotate any credential that may have been exposed.
