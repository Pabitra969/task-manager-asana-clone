const { createTask, getTaskById, listTasksByProject } = require('../models/taskModel');

async function createTaskHandler(req, res) {
  try {
    const { title, description, project_id, assigned_user_id, status_id, due_date } = req.body;
    const task = await createTask({ title, description, project_id, assigned_user_id, status_id, due_date });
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
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from listTasksByProjectHandler' });
  }
}
module.exports = { createTaskHandler, getTaskHandler, listTasksByProjectHandler };