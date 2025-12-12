const db = require('../config/db');

async function createUser({ email, password_hash, first_name, last_name, role='user' }) {
  const res = await db.query(
    `INSERT INTO users (email, password_hash, first_name, last_name, role) VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [email, password_hash, first_name, last_name, role]
  );
  return res.rows[0];
}

async function createUserByAdmin({ email, password_hash, first_name, last_name, role='user', account_status='active' }) {
  const res = await db.query(
    `INSERT INTO users (email, password_hash, first_name, last_name, role, account_status) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [email, password_hash, first_name, last_name, role, account_status]
  );
  return res.rows[0];
}


async function findByEmail(email) {
  const r = await db.query('SELECT * FROM users WHERE email=$1', [email]);
  return r.rows[0];
}

async function findById(id) {
  const r = await db.query('SELECT * FROM users WHERE user_id=$1', [id]);
  return r.rows[0];
}

async function listAllUsers() {
  const r = await db.query('SELECT * FROM users WHERE role != \'admin\' ORDER BY created_at DESC');
  return r.rows;
}



async function deleteUserByIds(userIds) {
  const res = await db.query('DELETE FROM users WHERE user_id = ANY($1::int[]) RETURNING user_id', [userIds]);
  return res.rows.map(row => row.user_id);
}

module.exports = { createUser, findByEmail, findById, listAllUsers, createUserByAdmin, deleteUserByIds }; 