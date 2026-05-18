# Campus Notification Platform

This repository contains a React frontend and a minimal Express backend for a campus notification platform.

## What was implemented

- `Frontend/`: React + Vite application with routing for:
  - Home
  - Placements
  - Events
  - Results
- `server/`: Express server with custom logging middleware for every request
- Vite proxy configured so `/api/*` requests are forwarded to the backend

## Run locally

1. Start the backend server:
```powershell
cd "d:\placement project\server"
npm install
npm start
```

2. Start the frontend:
```powershell
cd "d:\placement project\Frontend"
npm install
npm run dev
```

3. Open the app in the browser:
- `http://127.0.0.1:3000`

## Notes

- The backend exposes:
  - `/api/placements`
  - `/api/events`
  - `/api/results`
- The server uses a custom `logger` middleware at `server/logger.js`.
- The frontend fetches notifications from these endpoints and displays them in routed pages.

