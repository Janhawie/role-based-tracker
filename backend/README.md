# Avidus Task Manager — Backend

Express + MongoDB API providing JWT authentication, role-based access control
(Admin / User), task management, and activity logging.

## Requirements

- Node.js 18+
- MongoDB (local instance or a connection string such as MongoDB Atlas)

## Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and fill in the values:

| Variable         | Description                                      | Example                                            |
| ---------------- | ------------------------------------------------- | --------------------------------------------------- |
| `PORT`            | Port the API server listens on                    | `5000`                                               |
| `MONGO_URI`       | MongoDB connection string                         | `mongodb://127.0.0.1:27017/avidus_task_manager`      |
| `JWT_SECRET`      | Secret used to sign JWTs (use a long random value) | `replace_with_a_long_random_secret`                  |
| `JWT_EXPIRES_IN`  | JWT expiry                                        | `7d`                                                  |
| `CLIENT_URL`      | Frontend origin allowed by CORS                   | `http://localhost:5173`                              |

## Running

```bash
npm run dev    # start with nodemon (auto-restart)
npm start      # start normally
```

The API will be available at `http://localhost:<PORT>/api`, with a health
check at `GET /api/health`.

## Creating the first Admin user

New accounts created via `POST /api/auth/register` always get the `user`
role. To create or promote an admin account, run:

```bash
npm run seed:admin -- "Admin Name" admin@example.com password123
```

If a user with that email already exists, it is promoted to `admin` and set
to `active`. Otherwise a new admin account is created with the given
credentials.

## API Overview

All routes are prefixed with `/api`.

### Auth (`/api/auth`)

| Method | Route       | Access  | Description                          |
| ------ | ----------- | ------- | ------------------------------------- |
| POST   | `/register` | Public  | Register a new user (`role: user`)    |
| POST   | `/login`    | Public  | Log in, returns JWT + logs activity   |
| GET    | `/me`       | Private | Get the current authenticated user    |

### Tasks (`/api/tasks`) — all routes require authentication

Each user can only access their own tasks.

| Method | Route  | Description                          |
| ------ | ------ | ------------------------------------- |
| GET    | `/`    | List the current user's tasks         |
| POST   | `/`    | Create a task                         |
| GET    | `/:id` | Get one of the current user's tasks   |
| PUT    | `/:id` | Update a task (title/description/status) |
| DELETE | `/:id` | Delete a task                         |

### Admin (`/api/admin`) — all routes require an authenticated user with `role: admin`

| Method | Route                  | Description                                  |
| ------ | ---------------------- | --------------------------------------------- |
| GET    | `/users`                | List all users                               |
| DELETE | `/users/:id`            | Delete a user (and their tasks)              |
| PATCH  | `/users/:id/status`     | Set a user's status to `active`/`inactive`   |
| GET    | `/tasks`                | List all tasks across all users              |
| DELETE | `/tasks/:id`            | Delete any task                              |
| GET    | `/activity-logs`        | View recent activity logs (latest 200)       |
| GET    | `/analytics`            | Get totals: users, tasks, completed, pending |

## Activity Logging

Logins, task creation, task updates, and task deletions (including admin
deletions) are recorded in the `ActivityLog` collection with the acting
user, action type, details, and timestamp. Logging failures are caught
internally and never block the underlying request.

## Project Structure

```
src/
├── config/        # Database connection
├── controllers/   # Route handlers
├── middleware/     # Auth, role, and error-handling middleware
├── models/         # Mongoose schemas (User, Task, ActivityLog)
├── routes/         # Express routers
├── scripts/        # One-off scripts (e.g. seed:admin)
├── utils/          # Helpers (JWT signing, activity logging)
├── app.js          # Express app setup
└── server.js       # Entry point
```
