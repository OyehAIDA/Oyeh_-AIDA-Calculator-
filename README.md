# Next.js + Node.js Calculator (Railway-ready)

This repo is a minimal monorepo with:
- `apps/web` : Next.js frontend
- `apps/api` : Node.js (Express) backend

## Local run
```bash
npm install
npm run dev:api
# in a second terminal
npm run dev:web
```

Frontend: http://localhost:3000  
Backend:  http://localhost:3001

## Railway deploy (high level)
1. Push this repo to GitHub
2. In Railway: New Project → Deploy from GitHub repo
3. Create **two services** from the same repo:
   - Service A (Backend): Root Directory = `apps/api`
   - Service B (Frontend): Root Directory = `apps/web`
4. Generate a domain for the backend service.
5. Set the frontend variable: `NEXT_PUBLIC_API_URL=https://<backend-domain>`
6. Redeploy frontend.

Notes:
- Backend binds to `process.env.PORT` (required on Railway).
- Frontend reads `NEXT_PUBLIC_API_URL` at build/runtime.
