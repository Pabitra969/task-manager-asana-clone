const { listProjects } = require('../models/projectModel');
const { listStatuses } = require('../models/statusModel');

async function getAdminDashboard(req, res) {
  try {
    const projects = await listProjects();
    const statuses = await listStatuses();
    res.json({ projects, statuses });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error from getAdminDashboard' });
  }
}

module.exports = { getAdminDashboard };