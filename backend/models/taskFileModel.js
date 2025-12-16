const db = require('../config/db');

async function linkFileToTask({ task_id, file_id }) {
  await db.query('INSERT INTO task_files (task_id, file_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [task_id, file_id]);
}

async function getFilesByTaskId(task_id) {
  const r = await db.query(
    `SELECT * FROM files WHERE file_id IN (SELECT file_id FROM task_files WHERE task_id=$1)`,
    [task_id]
  );
  return r.rows;
}


module.exports = { linkFileToTask, getFilesByTaskId };