# Full-Stack CI/CD Pipeline (React + Node.js + GitHub Actions)

This project demonstrates a professional end-to-end CI/CD setup for a React frontend and Express backend using GitHub Actions.

## What is included

- Frontend app (`frontend`) using React + Vite + Vitest
- Backend API (`backend`) using Express + Jest + Supertest
- CI workflow to run tests on pull requests
- CD workflow to build and push Docker images to GitHub Container Registry (GHCR)
- Slack deployment notification on successful main branch deployment
- Docker image tags:
  - `latest`
  - `${GITHUB_SHA}`

## Prerequisites

- GitHub account
- Docker (local, optional for testing)
- Node.js 18+ (Node 20 used in workflows)

## Project structure

- `frontend/` React application and tests
- `backend/` Express API and tests
- `.github/workflows/ci.yml` PR test pipeline
- `.github/workflows/cd.yml` Build, publish, notify pipeline

## Local development

### Frontend

```bash
cd frontend
npm install
npm run dev
npm test
```

### Backend

```bash
cd backend
npm install
npm run dev
npm test
```

## GitHub Actions behavior

### CI (`ci.yml`)

Triggers on pull requests and runs:

1. Frontend tests
2. Backend tests

### CD (`cd.yml`)

Triggers on pushes to `main` (and manual dispatch), then:

1. Runs frontend and backend tests
2. Builds Docker images for both services
3. Pushes images to GHCR with tags:
   - `ghcr.io/<owner>/ci-cd-frontend:latest`
   - `ghcr.io/<owner>/ci-cd-frontend:<commit_sha>`
   - `ghcr.io/<owner>/ci-cd-backend:latest`
   - `ghcr.io/<owner>/ci-cd-backend:<commit_sha>`
4. Sends success notification to Slack (if webhook configured)

## Required repository settings

### Permissions

Ensure Actions have permission to write packages in repository settings:

- Settings -> Actions -> General -> Workflow permissions
- Select **Read and write permissions**

### Secrets

Add this repository secret:

- `SLACK_WEBHOOK_URL` (optional but required for notifications)

## Notes

- GHCR publishing uses `${{ secrets.GITHUB_TOKEN }}` with `packages: write` permission.
- If `SLACK_WEBHOOK_URL` is not configured, the notification job is safely skipped.