const db = require('../config/db');

async function createTask({ title, description, project_id, assigned_user_id, status_id, due_date }) {
  const r = await db.query(
    `INSERT INTO tasks (title, description, project_id, assigned_user_id, status_id, due_date) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [title, description, project_id, assigned_user_id, status_id, due_date]
  );
  return r.rows[0];
}

async function getTaskById(task_id) {
  const r = await db.query('SELECT * FROM tasks WHERE task_id=$1', [task_id]);
  return r.rows[0];
}

async function listTasksByProject(project_id) {
  const r = await db.query('SELECT * FROM tasks WHERE project_id=$1 ORDER BY created_at DESC', [project_id]);
  return r.rows;
}

module.exports = { createTask, getTaskById, listTasksByProject };