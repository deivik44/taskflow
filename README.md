# TaskFlow

A small full-stack task manager built with the MERN stack (MongoDB, Express.js, React.js, Node.js). Users can create tasks with a priority and due date, mark them done, filter them and delete them.

**Problem it solves:** keeping a simple, persistent to-do list with priorities and due dates.

## Features
- Create tasks (title, priority, optional due date)
- Mark tasks done / to do
- Filter by All / To do / Done
- Delete tasks
- Server-side validation (required title, max 100 chars, enum checks) and clear error messages in the UI
- Central Express error handler (400 validation, 404 not found, 500 server errors)

## Technologies
MongoDB + Mongoose, Express.js, React 18 (Vite), Node.js

## Architecture
```
taskflow/
├── server/            Express API
│   ├── models/Task.js     Mongoose schema + validation
│   ├── routes/tasks.js    REST routes (CRUD)
│   └── server.js          App setup, DB connection, error handler
└── client/            React (Vite) frontend
    └── src/App.jsx        UI + API calls (Vite proxies /api -> :5000)
```
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks?status= | List tasks (optional filter) |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Setup
Requirements: Node 18+, MongoDB running locally (or a MongoDB Atlas URI).
```bash
git clone <your-repo-url> && cd taskflow
cd server && npm install && cp .env.example .env
cd ../client && npm install
```

## Run
```bash
# terminal 1
cd server && npm run dev      # http://localhost:5000
# terminal 2
cd client && npm run dev      # http://localhost:5173
```

## Testing performed (manual)
- Create task with empty title -> API returns 400, UI shows error
- Create task with valid data -> appears in list, persisted in MongoDB
- Toggle done / to do -> status updates, filter tabs reflect it
- Delete task -> removed from list and DB
- PUT/DELETE with invalid or unknown ID -> 400 / 404 JSON error

## Known limitations
- No authentication (single shared list)
- No task editing UI beyond status toggle (API supports editing)
- No automated tests yet

## Screenshots
<!-- Add 1-2 screenshots of the running app here -->

## AI development experience (Code0)
<!-- FILL THIS IN HONESTLY after using the Code0 extension. -->
<!-- Describe how you used Code0, what you verified yourself, and the outcome. -->

### Code0 tasks (3-5)
1. **Task:** ...  **How it helped:** ...  **What I verified:** ...  **Outcome:** ...
2. **Task:** ...
3. **Task:** ...
