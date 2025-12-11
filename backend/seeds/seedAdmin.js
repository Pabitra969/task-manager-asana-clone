const { createUser, findByEmail } = require('../models/userModel');
const { hashPassword } = require('../utils/auth');
require('dotenv').config();

(async function () {
  try {
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const password = process.env.ADMIN_PASSWORD || 'Admin@123';
    const first_name = process.env.ADMIN_FIRST_NAME || 'Admin';
    const last_name = process.env.ADMIN_LAST_NAME || 'User';

    const existing = await findByEmail(email);
    if (existing) return console.log('Admin exists');

    const password_hash = await hashPassword(password);
    const admin = await createUser({ email, password_hash, first_name, last_name, role: 'admin' });
    console.log('Admin created:', admin.email);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
