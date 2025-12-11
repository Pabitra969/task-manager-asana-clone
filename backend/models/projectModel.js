const db = require('../config/db');

async function createProject({ name, description, status_id }) {
  const r = await db.query(
    `INSERT INTO projects (name, description, status_id) VALUES ($1,$2,$3) RETURNING *`,
    [name, description, status_id]
  );
  return r.rows[0];
}

async function listProjects() {
  const r = await db.query('SELECT * FROM projects ORDER BY created_at DESC');
  return r.rows;
}

module.exports = { createProject, listProjects };