const express = require("express");
const router = express.Router();

const userAuth = require("../middleware/userAuth");
const adminAuth = require("../middleware/adminAuth");

const { createProjectHandler, getAllProjects, deleteProjectHandler, updateProjectHandler, getProjectByIdHandler } = require("../controllers/projectController");

// Admin creates project
router.post("/create", userAuth, adminAuth, createProjectHandler);
router.delete("/delete/:project_id", userAuth, adminAuth, deleteProjectHandler);
router.post("/update/:project_id", userAuth, adminAuth, updateProjectHandler);
router.get("/:project_id", userAuth, adminAuth, getProjectByIdHandler);

// Get all projects
// router.get("/", userAuth, getAllProjects);

module.exports = router;
