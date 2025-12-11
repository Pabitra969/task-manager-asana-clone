const db = require('../config/db');

async function addComment({ task_id, user_id, comment_text, file_id=null }) {
  const r = await db.query(
    `INSERT INTO comments (task_id, user_id, comment_text, file_id) VALUES ($1,$2,$3,$4) RETURNING *`,
    [task_id, user_id, comment_text, file_id]
  );
  return r.rows[0];
}

module.exports = { addComment };