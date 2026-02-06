Railway settings (recommended):

Backend service:
- Root Directory: apps/api
- Start Command: npm start
- (Domain) Generate domain

Frontend service:
- Root Directory: apps/web
- Build Command: npm run build
- Start Command: npm start
- Variable: NEXT_PUBLIC_API_URL=https://<backend-domain>
- (Domain) Generate domain
