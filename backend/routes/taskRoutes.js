const express = require('express');
const router = express.Router();
const userAuth = require('../middleware/userAuth');
const { createTaskHandler, getTaskHandler } = require('../controllers/taskController');
const { listTasksByProjectHandler, updateTaskHandler, deleteTaskHandler, getFilesByTaskIdHandler, getAllTasksHandler, listTasksForUserHandler } = require('../controllers/taskController');
const adminAuth = require('../middleware/adminAuth');

router.get('/user', userAuth, listTasksForUserHandler);
router.get('/all', userAuth, adminAuth, getAllTasksHandler)
router.delete('/delete/:id', userAuth, adminAuth, deleteTaskHandler);
router.post('/update/:id', userAuth, adminAuth, updateTaskHandler );
router.post('/:project_id/create', userAuth, createTaskHandler);
router.get('/:id', userAuth, getTaskHandler);
router.get('/:project_id/tasks', userAuth, listTasksByProjectHandler);
router.get('/:id/files', userAuth, getFilesByTaskIdHandler);

module.exports = router;