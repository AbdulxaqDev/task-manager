Check that the backend API is running and all endpoints respond correctly.

Run these curl commands against http://localhost:3001/api/tasks and report the result of each:

1. GET /api/tasks — should return a JSON array
2. POST /api/tasks with body `{"title":"API Test Task","priority":"low"}` — should return the created task with an id
3. PATCH /api/tasks/:id (use the id from step 2) with body `{"completed":true}` — should return updated task
4. DELETE /api/tasks/:id (same id) — should return 200 or 204

After each step, show the HTTP status code and a summary of the response. At the end, give a pass/fail verdict.
