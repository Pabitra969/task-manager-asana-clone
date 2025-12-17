const { Pool } = require('pg');
require('dotenv').config();
const bcrypt = require('bcrypt');

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'task_manager_db',
  password: process.env.DB_PASSWORD || 'password',
  port: process.env.DB_PORT || 5432,
});

/* ===== Table creation functions ===== */

const createUsersTable = async () => {
  const q = `
    CREATE TABLE IF NOT EXISTS users (
      user_id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      first_name VARCHAR(255),
      last_name VARCHAR(255),
      role VARCHAR(20) DEFAULT 'user',
      account_status VARCHAR(20) DEFAULT 'inactive',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await pool.query(q);
  console.log('✔ users table ready');
};

const createStatusesTable = async () => {
  const q = `
    CREATE TABLE IF NOT EXISTS statuses (
      status_id SERIAL PRIMARY KEY,
      status_name VARCHAR(255) NOT NULL,
      status_color VARCHAR(50),
      is_default BOOLEAN DEFAULT false
    );
  `;
  await pool.query(q);
  console.log('✔ statuses table ready');
};

const createProjectsTable = async () => {
  const q = `
    CREATE TABLE IF NOT EXISTS projects (
      project_id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      status_id INTEGER REFERENCES statuses(status_id) ON DELETE SET NULL
    );
  `;
  await pool.query(q);
  console.log('✔ projects table ready');
};

const createTasksTable = async () => {
  const q = `
    CREATE TABLE IF NOT EXISTS tasks (
      task_id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      project_id INTEGER REFERENCES projects(project_id) ON DELETE CASCADE,
      assigned_user_id INTEGER REFERENCES users(user_id) ON DELETE SET NULL,
      status_id INTEGER REFERENCES statuses(status_id) ON DELETE SET NULL,
      due_date TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await pool.query(q);
  console.log('✔ tasks table ready');
};

const createFilesTable = async () => {
  const q = `
    CREATE TABLE IF NOT EXISTS files (
      file_id SERIAL PRIMARY KEY,
      file_name VARCHAR(255) NOT NULL,
      storage_path TEXT NOT NULL,
      mime_type VARCHAR(100),
      uploaded_by_user_id INTEGER REFERENCES users(user_id) ON DELETE SET NULL,
      uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await pool.query(q);
  console.log('✔ files table ready');
};

const createCommentsTable = async () => {
  const q = `
    CREATE TABLE IF NOT EXISTS comments (
      comment_id SERIAL PRIMARY KEY,
      task_id INTEGER REFERENCES tasks(task_id) ON DELETE CASCADE,
      user_id INTEGER REFERENCES users(user_id) ON DELETE SET NULL,
      comment_text TEXT NOT NULL,
      file_id INTEGER REFERENCES files(file_id) ON DELETE SET NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await pool.query(q);
  console.log('✔ comments table ready');
};

const createTaskFilesTable = async () => {
  const q = `
    CREATE TABLE IF NOT EXISTS task_files (
      task_id INTEGER REFERENCES tasks(task_id) ON DELETE CASCADE,
      file_id INTEGER REFERENCES files(file_id) ON DELETE CASCADE,
      PRIMARY KEY (task_id, file_id)
    );
  `;
  await pool.query(q);
  console.log('✔ task_files table ready');
};

/* ===== Single default admin creation ===== */
const createDefaultAdmin = async () => {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
  const firstName = process.env.ADMIN_FIRST_NAME || 'Admin';
  const lastName = process.env.ADMIN_LAST_NAME || 'User';

  try {
    const existing = await pool.query(`SELECT * FROM users WHERE role='admin' LIMIT 1`);
    if (existing.rows.length > 0) {
      console.log('✔ Admin exists, skipping creation');
      return;
    }

    const hash = await bcrypt.hash(adminPassword, 10);
    await pool.query(
      `INSERT INTO users (email, password_hash, first_name, last_name, role, account_status) VALUES ($1,$2,$3,$4,'admin','active')`,
      [adminEmail, hash, firstName, lastName]
    );
    console.log('🎉 Default admin created');
  } catch (err) {
    console.error('Error creating default admin', err);
    throw err;
  }
};

const createDefaultStatuses = async () => {
  try {
    const existing = await pool.query(`SELECT * FROM statuses LIMIT 4`);
    if (existing.rows.length > 3) {
      console.log('✔ Default statuses exist, skipping creation');
      return;
    }

    await pool.query(`INSERT INTO statuses (status_name, status_color, is_default) VALUES ('To Do', '#ADB0B8', TRUE)`);
    await pool.query(`INSERT INTO statuses (status_name, status_color, is_default) VALUES ('In Progress', '#6A9EFF', TRUE)`);
    await pool.query(`INSERT INTO statuses (status_name, status_color, is_default) VALUES ('Done', '#6BCF7A', TRUE)`);
    await pool.query(`INSERT INTO statuses (status_name, status_color, is_default) VALUES ('In Review', '#FFA76C, TRUE)`); 
    console.log('🎉 Default statuses created');
  } catch (err) {
    console.error('Error creating default statuses', err);
    throw err;
  }
};

/* ===== Initialize DB ===== */
const initializeDb = async () => {
  try {
    await createUsersTable();
    await createStatusesTable();
    await createProjectsTable();
    await createTasksTable();
    await createFilesTable();
    await createCommentsTable();
    await createTaskFilesTable();

    await createDefaultAdmin();
    await createDefaultStatuses();

    console.log('🎉 All database tables created and admin initialized');
  } catch (err) {
    console.error('DB init error', err);
    throw err;
  }
};

module.exports = {
  query: (text, params) => pool.query(text, params),
  initializeDb,
  pool,
};
