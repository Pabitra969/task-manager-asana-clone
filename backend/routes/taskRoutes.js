const express = require('express');
const router = express.Router();
const userAuth = require('../middleware/userAuth');
const { createTaskHandler, getTaskHandler } = require('../controllers/taskController');

router.post('/', userAuth, createTaskHandler);
router.get('/:id', userAuth, getTaskHandler);

module.exports = router;