const express = require("express");
const router = express.Router();

const userAuth = require("../middleware/userAuth");
const adminAuth = require("../middleware/adminAuth");

const { createProjectHandler, getAllProjects } = require("../controllers/projectController");

// Admin creates project
router.post("/create", userAuth, adminAuth, createProjectHandler);

// Users & Admins can view all projects
// router.get("/", userAuth, getAllProjects);

module.exports = router;
