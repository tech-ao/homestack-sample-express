# homestack-sample-express

Sample app for HomeStack.

A tiny Express API with no Dockerfile. HomeStack builds it automatically (Railpack) and
runs it with `npm start`.

- `GET /` returns a greeting and the app version.
- `GET /health` returns `{ "ok": true }` (use `/health` as the health check path).
- Listens on the `PORT` environment variable (HomeStack sets it).
- Optional: `CORS_ORIGIN` (comma-separated origins allowed to call the API from a browser).

Run locally: `npm install && npm start`, then open http://localhost:3000.
