const express = require('express');
const router = express.Router();
const userAuth = require('../middleware/userAuth');
const adminAuth = require('../middleware/adminAuth');
const { getAdminDashboard } = require('../controllers/adminController');
const { getAllUsers, addUser, deleteUsers, updateUsers, getAdminAllUsers } = require('../controllers/userController');

router.get('/dashboard', userAuth, adminAuth, getAdminDashboard);
router.get('/users', userAuth, adminAuth, getAllUsers);
router.get('/users/all', userAuth, adminAuth, getAdminAllUsers);
router.post('/addUser', userAuth, adminAuth, addUser);
router.post('/deleteUsers', userAuth, adminAuth, deleteUsers);
router.post('/updateUsers', userAuth, adminAuth, updateUsers);
module.exports = router;