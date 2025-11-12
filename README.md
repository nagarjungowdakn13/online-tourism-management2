# Online Tourism Management System (OTMS)

A futuristic web application to manage tourism bookings with **interactive frontend**, **Stripe payments**, **Google OAuth login**, and **admin panel**.

---

## **Tech Stack**

- **Frontend:** React, Bootstrap, Axios, Stripe, Google OAuth
- **Backend:** Node.js, Express.js, JWT Auth, Sequelize ORM
- **Database:** PostgreSQL
- **Deployment:** Render / Railway compatible
- **Email:** Nodemailer

---

## **Setup Instructions**

### Backend

1. `cd backend`
2. Install dependencies: `npm install`
3. Create `.env` from `.env.example` and set your:

DATABASE*URL=postgres://USER:PASSWORD@HOST:PORT/DBNAME
JWT_SECRET=supersecret
STRIPE_SECRET_KEY=sk_test*...
EMAIL_USER=your_ethereal_user
EMAIL_PASS=your_ethereal_pass
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
FRONTEND_URL=http://localhost:3000

PORT=5000 4. Run database migration: Sequelize auto-sync used. 5. Start server: `npm run dev`

### Frontend

1. `cd frontend`
2. Install dependencies: `npm install`
3. Create `.env`:
   REACT_APP_API_URL=http://localhost:5000/api

REACT*APP_STRIPE_PUBLISHABLE_KEY=pk_test*...
REACT_APP_GOOGLE_CLIENT_ID=...

4. Start React app: `npm start`

---

## **Deployment**

- Deploy **backend** and **frontend** to Render or Railway.
- Set environment variables in the platform.
- Ensure frontend points to backend API.

---

## **Features**

- User signup/login (JWT)
- Google OAuth login
- Tour package browsing & filtering
- Bookings with Stripe payments
- Admin panel: CRUD for users, packages, bookings
- Custom travel requests with email notification
- Dark/light mode toggle
- Responsive futuristic UI

## Quickstart (Windows)

Follow these steps to run locally on Windows (cmd):

1. Backend

- Create `backend/.env` by copying `backend/.env.example` and filling values for `DATABASE_URL`, `JWT_SECRET`, `STRIPE_SECRET_KEY`, and email settings.
- Install and start:

```bat
cd /d d:\online-tourism-management\backend
npm install
npm start
```

Backend API will be on http://localhost:5000 (health check at `/`).

2. Frontend

```bat
cd /d d:\online-tourism-management\frontend
npm install --legacy-peer-deps
npm start
```

Frontend will be on http://localhost:3000. The `proxy` in `frontend/package.json` points API calls to `http://localhost:5000` during development.

Troubleshooting

- Postgres connection errors: verify `DATABASE_URL` and that PostgreSQL is running; DB should exist before starting.
- CORS: ensure `FRONTEND_URL=http://localhost:3000` in backend `.env`.
- Stripe: use test keys (`sk_test...`); keep secrets in backend only.
- Google login: package `react-google-login` is deprecated; it still runs, but consider migrating to `@react-oauth/google` later.
