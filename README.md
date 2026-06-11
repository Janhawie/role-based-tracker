# Avidus Task Manager

A full-stack task management application with role-based access control (Admin / User) and user activity tracking.

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT authentication
- **Frontend:** React (Vite), React Router, Axios

## Project Structure

```
.
├── backend/   # Express + MongoDB API
└── frontend/  # React (Vite) client
```

See `backend/README.md` and `frontend/README.md` for full setup instructions.

## Quick Start

```bash
# 1. Backend
cd backend
npm install
cp .env.example .env   # then edit .env (MONGO_URI, JWT_SECRET, ...)
npm run dev             # http://localhost:5000/api

# 2. Frontend (new terminal)
cd frontend
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm run dev             # http://localhost:5173

# 3. Create the first admin account
cd backend
npm run seed:admin -- "Admin Name" admin@example.com password123
```

Sign up a regular account at `/register`, or log in with the seeded admin
account to access the Admin dashboard, user management, task monitoring,
and activity logs.

## Roles

- **User** — can create, view, update, and delete their own tasks.
- **Admin** — everything a user can do, plus: view/manage all users
  (activate/deactivate/delete), view and delete any task, and view a log of
  user activity (logins, task created/updated/deleted).
