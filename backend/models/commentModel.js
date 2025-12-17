const db = require('../config/db');

async function addComment({ task_id, user_id, comment_text, file_id=null }) {
  const r = await db.query(
    `INSERT INTO comments (task_id, user_id, comment_text, file_id) VALUES ($1,$2,$3,$4) RETURNING *`,
    [task_id, user_id, comment_text, file_id]
  );
  return r.rows[0];
}

async function updateComment({ comment_id, comment_text }) {
  const r = await db.query(
    `UPDATE comments SET comment_text=$1 WHERE comment_id=$2 RETURNING *`,
    [comment_text, comment_id]
  );
  return r.rows[0];
}

async function deleteComment({comment_id}) {
  const r = await db.query(
    `DELETE FROM comments WHERE comment_id=$1 RETURNING *`,
    [comment_id]
  );
  return r.rows[0];
}

async function getCommentsByTaskId(task_id) {
  const r = await db.query(
    `SELECT  c.comment_id, c.comment_text, c.created_at, c.file_id, u.user_id, u.first_name || ' ' || u.last_name AS user_name
    FROM comments c
    JOIN users u ON c.user_id = u.user_id
    WHERE c.task_id = $1
    ORDER BY c.created_at ASC
    `,
    [task_id]
  );
  return r.rows;
}

module.exports = { addComment, updateComment, deleteComment, getCommentsByTaskId };