# Job Application Tracker (Node.js + Express + MongoDB + React + Vite + Tailwind)

## What is included
- backend/: Express API + Mongoose models
- frontend/: Vite + React app with Tailwind CSS UI
- .env.example files for both backend and frontend

## Quick start (local)
1. Make sure you have Node.js installed (v18+ recommended) and MongoDB running locally (`mongod`).
2. Backend:
   - `cd backend`
   - `npm install`
   - copy `.env.example` to `.env` and modify if needed
   - `npm run dev`
3. Frontend:
   - `cd frontend`
   - `npm install`
   - copy `.env.example` to `.env` and modify if needed
   - `npm run dev`
4. Open the frontend URL shown by Vite (usually http://localhost:5173)

## Notes
- The project defaults to `mongodb://localhost:27017/job-app-tracker`. For Atlas, replace `MONGO_URI` in backend/.env.
- If ports conflict, change `PORT` in backend/.env or Vite port via `--port`.
