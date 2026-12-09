# Bookworm Backend

Express + MongoDB API for Bookworm.

## Run locally
```bash
cp .env.example .env   # fill in values
npm install
npm run dev
```

API: http://localhost:3000/api  
Health: `GET /api/health`  
Metrics: `GET /api/metrics` (Prometheus)

## Environment
See `.env.example`.

- `MONGO_URI` (required)
- `JWT_SECRET` (required)
- `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` (required for image uploads)
- `CLIENT_URL` - comma-separated allowed frontend origins (e.g. `https://your-app.vercel.app`)
- `PORT` (default 3000)

## Deploy (Render)
- Use the repo-root `render.yaml` Blueprint, or deploy this folder as a Node web service.
- Build: `npm install`
- Start: `npm start`

Docker:
```bash
docker build -t bookworm-api .
docker run -p 3000:3000 --env-file .env bookworm-api
```

## Monitoring (Prometheus + Grafana)
```bash
docker compose -f docker-compose.monitoring.yml up --build
```
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3001 (`admin` / `admin`)
