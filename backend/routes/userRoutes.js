const express = require('express');
const router = express.Router();
const { signup, login, logout } = require('../controllers/userController');
const userAuth = require('../middleware/userAuth');

router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);
// router.post('/dashboard', userAuth, dashboard)

module.exports = router;