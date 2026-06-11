# Avidus Task Manager — Frontend

React (Vite) client for the Avidus Task Manager. Provides authentication,
a personal task dashboard, and an admin area for user management, task
monitoring, and activity logs.

## Requirements

- Node.js 18+
- The backend API running (see `../backend/README.md`)

## Setup

```bash
cd frontend
npm install
cp .env.example .env
```

| Variable        | Description                  | Example                       |
| ---------------- | ----------------------------- | -------------------------------- |
| `VITE_API_URL`    | Base URL of the backend API    | `http://localhost:5000/api`      |

## Running

```bash
npm run dev      # start the Vite dev server (default: http://localhost:5173)
npm run build    # production build (output: dist/)
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Pages & Roles

| Route                   | Access       | Description                              |
| ------------------------ | ------------- | ------------------------------------------ |
| `/login`                  | Public        | Sign in                                    |
| `/register`               | Public        | Create an account (registers as `user`)   |
| `/dashboard`              | Authenticated | Personal task list (create/edit/delete)   |
| `/admin`                  | Admin only    | Analytics overview (users/tasks/completed/pending) |
| `/admin/users`            | Admin only    | View users, activate/deactivate, delete   |
| `/admin/tasks`            | Admin only    | View and delete any user's tasks          |
| `/admin/activity-logs`    | Admin only    | View login/task activity history          |

The "Admin" section of the sidebar is only shown to users with the `admin`
role, and the `/admin/*` routes redirect non-admin users back to
`/dashboard`.

## Project Structure

```
src/
├── api/            # Axios client + API request helpers
├── components/
│   ├── admin/      # Admin-only UI pieces (StatCard)
│   ├── common/      # Shared UI (Loader, Badge)
│   ├── layout/      # App shell (Navbar, Sidebar, Layout)
│   └── tasks/        # Task list/form/item
├── context/         # Auth context + hook
├── pages/           # Route-level pages (incl. pages/admin)
├── routes/           # Route guards (ProtectedRoute, AdminRoute)
├── App.jsx           # Route definitions
└── main.jsx          # App entry point
```
