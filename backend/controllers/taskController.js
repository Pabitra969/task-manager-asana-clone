const { createTask, getTaskById, listTasksByProject, deleteTask, updateTask, getAllTasks, listTasksByUser} = require('../models/taskModel');
const { listStatuses } = require('../models/statusModel');
const { getFilesByTaskId } = require('../models/taskFileModel');
const { get } = require('../routes/commentRoutes');

async function listTasksForUserHandler(req, res) {
  try {
    const tasks = await listTasksByUser(req.user.user_id);
    if (!tasks) return res.status(404).json({ message: 'Not found' });
    const statuses = await listStatuses();
    if (!statuses) return res.status(404).json({ message: 'Not found' });
    res.json({tasks, statuses});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from listTasksForUserHandler' });
  }
}
 


async function modifyTaskHandler(req, res) {
  try {
    const { title, description, project_id, assigned_user_id, status_id, due_date } = req.body;
    const task = await createTask({ title, description, project_id, assigned_user_id, status_id, due_date });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from createTaskHandler' });
  }
}

async function createTaskHandler(req, res) {
  try {
    const project_id = req.params.project_id;
    console.log("Project ID from createTaskHandler:", project_id)
    if(!project_id) return res.status(400).json({ message: 'Project ID is required to add the task' });
    const {title} = req.body;
    if(!title) return res.status(400).json({ message: 'Title is required to add the task' });
    const task = await createTask({title, project_id});
    console.log("Task from createTaskHandler:", task);
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from createTaskHandler' });
  }
}

async function getTaskHandler(req, res) {
  try {
    const task = await getTaskById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from getTaskHandler' });
  }
}

async function listTasksByProjectHandler(req, res) {
  try {
    const tasks = await listTasksByProject(req.params.project_id);
    if (!tasks) return res.status(404).json({ message: 'Not found' });
    const statuses = await listStatuses();
    if (!statuses) return res.status(404).json({ message: 'Not found' });
    res.json({tasks, statuses});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from listTasksByProjectHandler' });
  }
}

async function updateTaskHandler(req, res) {
  const { id } = req.params;
  if(!id) return res.status(400).json({ message: 'Task ID is required' });
  try {
    const task = await getTaskById(id);
    if(!task) return res.status(404).json({ message: 'Task not found' });
    const updatedTask = await updateTask(id, req.body);
    res.json(updatedTask);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Server error from updateTaskHandler' });
  }
}

async function deleteTaskHandler(req, res) {  
  const { id } = req.params;
  if(!id) return res.status(400).json({ message: 'Task ID is required' });
  try {
    const task = await getTaskById(id);
    if(!task) return res.status(404).json({ message: 'Task not found' });
    await deleteTask(id);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from deleteTaskHandler' });
  }
}

async function getFilesByTaskIdHandler(req, res) {
  const { id } = req.params;
  if(!id) return res.status(400).json({ message: 'Task ID is required' });
  try {
    const task = await getTaskById(id);
    if(!task) return res.status(404).json({ message: 'Task not found' });
    const files = await getFilesByTaskId(id);
    res.json(files);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from getFilesByTaskIdHandler' });
  }
}

async function getAllTasksHandler(req, res) {
  try {
    const tasks = await getAllTasks();
    res.json(tasks);
  }
  catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from getAllTasksHandler' });
  }
}


module.exports = { createTaskHandler, getTaskHandler, listTasksByProjectHandler, updateTaskHandler, deleteTaskHandler, getFilesByTaskIdHandler, getAllTasksHandler, modifyTaskHandler, listTasksForUserHandler };