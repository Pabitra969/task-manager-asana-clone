const express = require('express');
const router = express.Router();
const userAuth = require('../middleware/userAuth');
const adminAuth = require('../middleware/adminAuth');
const { getAdminDashboard } = require('../controllers/adminController');
const { getAllUsers, addUser } = require('../controllers/userController');

router.get('/dashboard', userAuth, adminAuth, getAdminDashboard);
router.get('/users', userAuth, adminAuth, getAllUsers)
router.post('/addUser', userAuth, adminAuth, addUser);

module.exports = router;