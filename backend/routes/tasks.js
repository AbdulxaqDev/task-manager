const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  const { priority, completed } = req.query;
  let query = "SELECT * FROM tasks WHERE 1=1";
  const params = [];

  if (priority) {
    query += " AND priority = ?";
    params.push(priority);
  }
  if (completed !== undefined) {
    query += " AND completed = ?";
    params.push(completed === "true" ? 1 : 0);
  }

  query += " ORDER BY created_at DESC";
  const tasks = db.prepare(query).all(...params);
  res.json(tasks);
});

router.post("/", (req, res) => {
  const { title, priority = "medium", due_date = null } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }
  const result = db
    .prepare("INSERT INTO tasks (title, priority, due_date) VALUES (?, ?, ?)")
    .run(title.trim(), priority, due_date);
  const task = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(result.lastInsertRowid);
  res.status(201).json(task);
});

router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const { completed, priority, due_date, title } = req.body;
  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
  if (!task) return res.status(404).json({ error: "Task not found" });

  db.prepare(
    `
    UPDATE tasks SET
      completed = COALESCE(?, completed),
      priority  = COALESCE(?, priority),
      due_date  = COALESCE(?, due_date),
      title     = COALESCE(?, title)
    WHERE id = ?
  `,
  ).run(
    completed !== undefined ? (completed ? 1 : 0) : null,
    priority ?? null,
    due_date ?? null,
    title ?? null,
    id,
  );

  res.json(db.prepare("SELECT * FROM tasks WHERE id = ?").get(id));
});

router.delete("/:id", (req, res) => {
  const result = db
    .prepare("DELETE FROM tasks WHERE id = ?")
    .run(req.params.id);
  if (result.changes === 0)
    return res.status(404).json({ error: "Task not found" });
  res.status(204).end();
});

module.exports = router;
