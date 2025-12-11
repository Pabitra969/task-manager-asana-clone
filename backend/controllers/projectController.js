const { createProject, listProjects } = require('../models/projectModel');

async function createProjectHandler(req, res) {
  try {
    const { name, description, status_id = "1" } = req.body;

    if (!name) return res.status(400).json({ message: "Project name is required" });

    const project = await createProject({ name, description, status_id });
    res.json(project);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error from createProjectHandler" });
  }
}

async function getAllProjects(req, res) {
  try {
    const projects = await listProjects();
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { createProjectHandler, getAllProjects };
