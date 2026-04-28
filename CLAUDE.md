# Task Manager — Claude Instructions

## Project Overview
Full-stack Task Manager app. Node.js/Express backend with built-in SQLite, React/Vite frontend.

## How to Run

### Backend
```bash
cd backend
npm run dev    # node --experimental-sqlite --watch server.js
```
Runs on: http://localhost:3001

### Frontend
```bash
cd frontend
npm run dev
```
Runs on: http://localhost:5173

## Architecture

```
claude_workflow/
├── CLAUDE.md
├── backend/
│   ├── server.js        # Express entry point (port 3001)
│   ├── db.js            # SQLite init using node:sqlite (built-in, no install)
│   ├── tasks.db         # SQLite database file (created on first run)
│   └── routes/tasks.js  # GET/POST/PATCH/DELETE /api/tasks
└── frontend/
    └── src/
        ├── App.jsx                    # Root component, state + fetch logic
        └── components/
            ├── AddTaskForm.jsx        # Form: title, priority, due date
            ├── TaskList.jsx           # Renders list of TaskItems
            └── TaskItem.jsx           # Single task row with controls
```

## API Reference

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| GET | /api/tasks | — | List all tasks |
| POST | /api/tasks | `{ title, priority?, due_date? }` | Create task |
| PATCH | /api/tasks/:id | `{ completed?, priority?, due_date?, title? }` | Update task |
| DELETE | /api/tasks/:id | — | Delete task |

## Database
- Engine: Node.js built-in `node:sqlite` (requires `--experimental-sqlite` flag)
- File: `backend/tasks.db`
- Schema: `tasks(id, title, completed, priority, due_date, created_at)`
- Priority values: `low` | `medium` | `high`

## Key Notes
- `node:sqlite` is built into Node 22+, no npm package needed
- CORS is enabled for all origins (dev only)
- Frontend API base URL is hardcoded to `http://localhost:3001/api/tasks` in App.jsx
