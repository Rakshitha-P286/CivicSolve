const Issue = require("../models/issue");

// CREATE ISSUE
const createIssue = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      location,
    } = req.body;

    if (!title || !description || !category || !location) {
      return res.status(400).json({
        message: "All issue fields are required",
      });
    }

    const issue = await Issue.create({
      title,
      description,
      category,
      location,
      reportedBy: req.user.userId,
      status: "Reported",
      assignedCollege: "",
    });

    console.log("✅ ISSUE SAVED:", issue);

    res.status(201).json({
      success: true,
      message: "Issue reported successfully! 🎉",
      issue,
    });

  } catch (error) {
    console.error("CREATE ISSUE ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error while creating issue",
      error: error.message,
    });
  }
};


// GET MY ISSUES
const getMyIssues = async (req, res) => {
  try {
    const issues = await Issue.find({
      reportedBy: req.user.userId,
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      issues,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


// GET ALL ISSUES FOR ASSIGN DASHBOARD
const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find()
      .sort({ createdAt: -1 });

    console.log("📋 ALL ISSUES:", issues.length);

    res.json({
      success: true,
      issues,
    });

  } catch (error) {
    console.error("GET ALL ISSUES ERROR:", error);

    res.status(500).json({
      message: "Server error while fetching issues",
    });
  }
};


// ASSIGN COLLEGE
const assignIssue = async (req, res) => {
  try {
    const { college } = req.body;

    if (!college) {
      return res.status(400).json({
        message: "Please select a college",
      });
    }

    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      {
        assignedCollege: college,
        status: "Assigned",
      },
      { new: true }
    );

    if (!issue) {
      return res.status(404).json({
        message: "Issue not found",
      });
    }

    res.json({
      success: true,
      message: "Issue assigned successfully! 🎓",
      issue,
    });

  } catch (error) {
    console.error("ASSIGN ERROR:", error);

    res.status(500).json({
      message: "Server error while assigning issue",
    });
  }
};


module.exports = {
  createIssue,
  getMyIssues,
  getAllIssues,
  assignIssue,
};