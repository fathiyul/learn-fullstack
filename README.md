# Fullstack To‑Do App (Dockerized)

Simple fullstack app to create tasks with a sketch. The frontend is a static page (served by Nginx) that talks to a Node.js/Express API, which persists data in MongoDB.

## Project Structure
- `frontend/`: Static SPA (`index.html`) served by Nginx.
- `backend/`: Node.js/Express API with Mongoose models.
- `docker-compose.yml`: Orchestrates frontend, backend, and MongoDB.
- `backend/Dockerfile`, `frontend/Dockerfile`: Service images.

## Tech Stack
- Frontend: HTML/CSS/JS (no framework), served by Nginx
- Backend: Node.js 18, Express, CORS, Mongoose
- Database: MongoDB (official image)
- Orchestration: Docker Compose 3.8

## Quick Start (Docker Compose)
Prerequisites: Docker and Docker Compose installed.

1) Build and start all services:
   - `docker-compose up --build`

2) Access the app:
   - Frontend: `http://localhost:8080`
   - Backend health: `http://localhost:3001/`

3) Stop services:
   - `docker-compose down`

Data persists in a named volume `mongo-data` (see `docker-compose.yml`).

## Environment & Ports
- Frontend container: exposes port `80` → mapped to host `8080`
- Backend container: exposes `3001` → mapped to host `3001`
- Mongo container: exposes `27017` → mapped to host `27017`
- Backend env: `MONGO_URI=mongodb://mongo:27017/todoapp` (service name `mongo` is the hostname inside the Compose network)

## API Endpoints
Base URL: `http://localhost:3001`

- `GET /api/tasks`: List tasks (newest first)
- `POST /api/tasks`: Create task
  - Body: `{ itemName: string, image: string }` where `image` is a Base64 data URL (PNG from canvas)
- `PUT /api/tasks/:id`: Update completion status
  - Body: `{ completionStatus: boolean }`
- `DELETE /api/tasks/:id`: Delete task

## Local Development (without Docker)
Optionally run services locally for quick iteration:

Backend
- `cd backend`
- `npm install`
- Ensure MongoDB is running locally (default URI `mongodb://localhost:27017/todoapp`)
- `npm start` (starts on `http://localhost:3001`)

Frontend
- Open `frontend/index.html` directly in a browser, or serve statically with any dev server. It calls the backend at `http://localhost:3001`.

## Troubleshooting
- Backend can’t connect to Mongo:
  - With Docker: confirm `mongo` service is healthy; check logs `docker-compose logs -f mongo`.
  - Local dev: ensure MongoDB is running on `localhost:27017` or set `MONGO_URI`.
- CORS issues: The backend enables CORS via `cors` middleware.
- Nothing shows in the list: Open devtools console; check network requests to `http://localhost:3001/api/tasks`.

## Scripts
- Backend: `npm start` runs `server.js`.

## License
This project is for learning purposes. No license specified.

