const db = require('../config/db');

async function createUser({ email, password_hash, first_name, last_name, role='user' }) {
  const res = await db.query(
    `INSERT INTO users (email, password_hash, first_name, last_name, role) VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [email, password_hash, first_name, last_name, role]
  );
  return res.rows[0];
}

async function createUserByAdmin({ email, password_hash, first_name, last_name, role='user', account_status='inactive' }) {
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
  const r = await db.query('SELECT * FROM users WHERE role != \'admin\' AND account_status != \'inactive\' ORDER BY created_at DESC');
  return r.rows;
}

async function listAdminAllUsers() {
  const r = await db.query('SELECT * FROM users WHERE role != \'admin\' ORDER BY created_at DESC');
  return r.rows;
}


async function deleteUserByIds(user_ids) {
  const res = await db.query(
    'DELETE FROM users WHERE user_id = ANY($1) RETURNING user_id',
    [user_ids]
  );

  return res.rows;
}


async function updateUserById(user_id, { email, first_name, last_name, role="user", password_hash=null, account_status="inactive" }) {
  console.log("in userModal " + account_status);

  if(password_hash) {
    const res = await db.query(
      `UPDATE users 
      SET email = $1, first_name = $2, last_name = $3, role = $4, password_hash = $5, account_status = $6
      WHERE user_id = $7
      RETURNING *`,
      [email, first_name, last_name, role, password_hash, account_status, user_id ]
    );
    return res.rows[0];
  }

  const res = await db.query(
    `UPDATE users 
     SET email = $1, first_name = $2, last_name = $3, role = $4, account_status = $6
     WHERE user_id = $5
     RETURNING *`,
    [email, first_name, last_name, role, user_id, account_status]
  );

  return res.rows[0];
}


module.exports = { createUser, findByEmail, findById, listAllUsers, createUserByAdmin, deleteUserByIds, updateUserById, listAdminAllUsers };