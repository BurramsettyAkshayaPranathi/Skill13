# Full-Stack Deployment Demo

This workspace contains:

- `frontend`: React application prepared for production build
- `backend`: Spring Boot application prepared for JAR packaging and MySQL deployment

## Backend configuration

Default database credentials are configured for local MySQL:

- username: `root`
- password: `root`
- database: `deployment_demo`

Runtime environment variables:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `CORS_ALLOWED_ORIGINS`

## Deployment

Run `backend\build-backend.cmd` to:

- build the React app
- copy `frontend/dist` into `backend/src/main/resources/static`
- package the backend as a Spring Boot JAR

For local frontend development with `npm run dev`, Vite proxies `/api` requests to `http://localhost:8080`.
