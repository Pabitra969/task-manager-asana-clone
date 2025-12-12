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

async function deleteProject(project_id) {
  const r = await db.query('DELETE FROM projects WHERE project_id=$1 RETURNING *', [project_id]);
  return r.rows[0];
}

async function getProjectById(project_id) {
  const r = await db.query('SELECT * FROM projects WHERE project_id=$1', [project_id]);
  return r.rows[0];
}

async function updateProject({ project_id, name, description, status_id }) {
  const r = await db.query(
    `UPDATE projects SET name=$1, description=$2, status_id=$3 WHERE project_id=$4 RETURNING *`,
    [name, description, status_id, project_id]
  );
  return r.rows[0];
}



module.exports = { createProject, listProjects, deleteProject, getProjectById, updateProject};