const db = require('../config/db');

async function createStatus({ status_name, status_color, is_default=false }) {
  const r = await db.query(
    `INSERT INTO statuses (status_name, status_color, is_default) VALUES ($1,$2,$3) RETURNING *`,
    [status_name, status_color, is_default]
  );
  return r.rows[0];
}

async function listStatuses() {
  const r = await db.query('SELECT * FROM statuses ORDER BY status_id');
  return r.rows;
}

module.exports = { createStatus, listStatuses };