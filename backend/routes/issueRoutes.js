const express = require("express");

const {
  createIssue,
  getMyIssues,
  getAllIssues,
  assignIssue,
} = require("../controllers/issueController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();


// Citizen reports issue
router.post("/", protect, createIssue);


// Citizen sees own issues
router.get("/my", protect, getMyIssues);


// Assign dashboard gets ALL issues
router.get("/all", protect, getAllIssues);


// Assign issue to college
router.put("/:id/assign", protect, assignIssue);


module.exports = router;