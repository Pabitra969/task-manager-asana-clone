const express = require("express");
const router = express.Router();

const userAuth = require("../middleware/userAuth");
const adminAuth = require("../middleware/adminAuth");

const { createProjectHandler, getAllProjects, deleteProjectHandler } = require("../controllers/projectController");

// Admin creates project
router.post("/create", userAuth, adminAuth, createProjectHandler);
router.post("/delete/:project_id", userAuth, adminAuth, deleteProjectHandler);

// Get all projects
// router.get("/", userAuth, getAllProjects);

module.exports = router;
