const express = require('express');
const router = express.Router();
const userAuth = require('../middleware/userAuth');
const { createTaskHandler, getTaskHandler } = require('../controllers/taskController');
const { listTasksByProjectHandler } = require('../controllers/taskController');

router.post('/', userAuth, createTaskHandler);
router.get('/:id', userAuth, getTaskHandler);
router.get('/:project_id/tasks', userAuth, listTasksByProjectHandler);

module.exports = router;