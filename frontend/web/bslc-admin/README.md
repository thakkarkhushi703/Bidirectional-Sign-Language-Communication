# BSLC Admin
Run (needs Node.js 18+): `npm install` then `npm run dev`. With no backend, any email and password log you in (sample data only).

Connect a backend: copy `.env.example` to `.env` and set `VITE_API_URL`.

| Method | Path | Body / result |
|---|---|---|
| POST | /auth/login | {email,password} → {token} |
| POST | /auth/forgot-password | {email} |
| POST | /auth/reset-password | {email,code,newPassword} |
| GET, DELETE /:id | /users, /signs, /logs | users {id,name,email,type}; signs {id,name,language,type}; logs {id,mode,language,date (ISO)} |
| POST | /signs | multipart: name, language, type, video |
| GET | /reports/summary | {daily:[7 numbers],sessions,activeUsers,accuracy} |

Errors return {message}. The backend must check the admin role on every request.
