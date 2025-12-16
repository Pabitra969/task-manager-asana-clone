const db = require('../config/db');

async function createFile({ file_name, storage_path, mime_type, uploaded_by_user_id }) {
  const r = await db.query(
    `INSERT INTO files (file_name, storage_path, mime_type, uploaded_by_user_id) VALUES ($1,$2,$3,$4) RETURNING *`,
    [file_name, storage_path, mime_type, uploaded_by_user_id]
  );
  return r.rows[0];
}

async function getFileById(file_id) {
  const r = await db.query('SELECT * FROM files WHERE file_id=$1', [file_id]);
  return r.rows[0];
}


module.exports = { createFile };