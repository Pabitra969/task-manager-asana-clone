const { createProject, listProjects, deleteProject, getProjectById, updateProject} = require('../models/projectModel');

async function createProjectHandler(req, res) {
  try {
    const { name, description="", status_id = "1" } = req.body;

    if (!name) return res.status(400).json({ message: "Project name is required" });

    const project = await createProject({ name, description, status_id });
    res.json(project);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error from createProjectHandler" });
  }
}

async function deleteProjectHandler(req, res) {
  const { project_id } = req.params;
  if (!project_id) return res.status(400).json({ message: "Project ID is required" });
  try {
    const project = await deleteProject(project_id);
    res.json(project);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error from deleteProjectHandler" });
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

async function updateProjectHandler(req, res) {
  const { project_id } = req.params;
  console.log(project_id);
  const { name, description="", status_id="1" } = req.body;
  console.log("name of the project", name);
  console.log("description of the project", description);
  console.log("status_id of the project", status_id);
  if(!project_id) return res.status(400).json({ message: "Project ID is required" });
  try {
    const project = await getProjectById(project_id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    const updatedProject = await updateProject({ project_id, name, description, status_id });
    res.json(updatedProject);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error from updateProjectHandler" });  
  }
}

async function getProjectByIdHandler(req, res) {
  const { project_id } = req.params;
  if(!project_id) return res.status(400).json({ message: "Project ID is required to fetch project" });
  try {
    const project = await getProjectById(project_id);
    if(!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error from getProjectByIdHandler" });
  }
}

module.exports = { createProjectHandler, getAllProjects, deleteProjectHandler, updateProjectHandler, getProjectByIdHandler };
