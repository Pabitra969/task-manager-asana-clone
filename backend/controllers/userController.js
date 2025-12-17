const { createUser, findByEmail, listAllUsers, createUserByAdmin, deleteUserByIds, updateUserById, listAdminAllUsers } = require('../models/userModel');
const { hashPassword, comparePassword, signToken } = require('../utils/auth');

async function signup(req, res) {
  try {
    const { email, password, first_name, last_name } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'email & password required' });
    const existing = await findByEmail(email);
    if (existing) return res.status(400).json({ message: 'Email already exists' });
    const password_hash = await hashPassword(password);
    const user = await createUser({ email, password_hash, first_name, last_name });
    const token = signToken({ user_id: user.user_id });
    res.json({ user: { user_id: user.user_id, email: user.email, first_name, last_name, role: user.role }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from signup' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await findByEmail(email);
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await comparePassword(password, user.password_hash);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    if(user.account_status === 'inactive') return res.status(400).json({ message: 'Account is inactive' });
    const token = signToken({ user_id: user.user_id });
    res.json({ token, user: { user_id: user.user_id, email: user.email, first_name: user.first_name, last_name: user.last_name, role: user.role }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from login' });
  }
}

async function logout(req, res) {
  const cookies = req.cookies;
  if (!cookies?.jwt) return res.sendStatus(204);
  res.clearCookie('jwt', { httpOnly: true, sameSite: 'none', secure: true });
  res.status(200).json({ message: 'Logout Successful' });
}

async function getAllUsers(req, res) {
  try {
    const projects = await listAllUsers();
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error from getAllUsers' });
  }
}

async function getAdminAllUsers(req, res) {
  try {
    const users = await listAdminAllUsers();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error from getAdminAllUsers' });
  }
}
  

async function addUser(req, res) {
  try {
    const { email, password, first_name, last_name} = req.body;
    if (!email || !password) return res.status(400).json({ message: 'email & password required' });
    const existing = await findByEmail(email);
    if (existing) return res.status(400).json({ message: 'Email already exists' });
    const password_hash = await hashPassword(password);
    const user = await createUserByAdmin({ email, password_hash, first_name, last_name });
    const token = signToken({ user_id: user.user_id });
    res.json({ user: { user_id: user.user_id, email: user.email, first_name, last_name, role: user.role }, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error from addUser' });
  }
}

async function deleteUsers(req, res) {
  try {
    const { user_ids } = req.body;
    if (!user_ids) {
      return res.status(400).json({ message: 'Invalid user_ids' });
    }
    const deletedUsers = await deleteUserByIds(user_ids);
    res.status(200).json({ message: 'Users deleted successfully', deletedUsers });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error from deleteUsers' });
  }
}

async function updateUsers(req, res) {
  try {
    const {user_id, email, first_name, last_name, password, account_status } = req.body;
    console.log("from update user controller - " + req.body.account_status)
    if (!user_id) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    let password_hash;
    if (password) {
      password_hash = await hashPassword(password);
    }

    const updatedUser = await updateUserById(user_id, { email, first_name, last_name, password_hash, account_status });

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found'});
    }

    return res.status(200).json({ message: 'User updated successfully', user: updatedUser });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error from updateUsers' });
  }
}




module.exports = { signup, login, getAllUsers, addUser, logout, deleteUsers, updateUsers, getAdminAllUsers }; 
