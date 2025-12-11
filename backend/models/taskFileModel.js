const db = require('../config/db');

async function linkFileToTask({ task_id, file_id }) {
  await db.query('INSERT INTO task_files (task_id, file_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [task_id, file_id]);
}

module.exports = { linkFileToTask };