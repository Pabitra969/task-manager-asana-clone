const db = require('../config/db');

async function createTask({ title, description="", project_id, assigned_user_id=null, status_id="1", due_date=null }) {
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

async function listTasksByUser(user_id) {
  const r = await db.query('SELECT * FROM tasks WHERE assigned_user_id=$1 ORDER BY created_at DESC', [user_id]);
  return r.rows;
}

async function updateTask(task_id, data) {
  const { title, description, assigned_user_id, status_id, due_date } = data;
  const fields = [];
  const values = [];
  let paramCount = 1;

  if (title !== undefined) {
    fields.push(`title = $${paramCount++}`);
    values.push(title);
  }
  if (description !== undefined) {
    fields.push(`description = $${paramCount++}`);
    values.push(description);
  }
  if (assigned_user_id !== undefined) {
    fields.push(`assigned_user_id = $${paramCount++}`);
    values.push(assigned_user_id);
  }
  if (status_id !== undefined) {
    fields.push(`status_id = $${paramCount++}`);
    values.push(status_id);
  }
  if (due_date !== undefined) {
    fields.push(`due_date = $${paramCount++}`);
    values.push(due_date);
  }

  if (fields.length === 0) {
    // Nothing to update
    return getTaskById(task_id);
  }

  const query = `UPDATE tasks SET ${fields.join(', ')} WHERE task_id = $${paramCount} RETURNING *`;
  values.push(task_id);

  const r = await db.query(query, values);
  return r.rows[0];
}

async function deleteTask(task_id) {
  const r = await db.query(
    `DELETE FROM tasks WHERE task_id=$1 RETURNING *`,
    [task_id]
  );
  return r.rows[0];
}


async function getAllTasks() {
  const r = await db.query('SELECT * FROM tasks ORDER BY created_at DESC');
  return r.rows;
}




module.exports = { createTask, getTaskById, listTasksByProject, updateTask, deleteTask, getAllTasks, listTasksByUser };