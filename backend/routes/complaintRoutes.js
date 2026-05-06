const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaint,
  deleteComplaint,
  updateStatus,
  getAnalytics
} = require("../controllers/complaintController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// CREATE
router.post("/", authMiddleware, createComplaint);

// USER
router.get("/my", authMiddleware, getMyComplaints);

// ADMIN - analytics
router.get("/analytics", authMiddleware, roleMiddleware("admin"), getAnalytics);

// ADMIN - all complaints (filters/search)
router.get("/", authMiddleware, roleMiddleware("admin"), getAllComplaints);

// UPDATE
router.put("/:id", authMiddleware, updateComplaint);

// DELETE
router.delete("/:id", authMiddleware, deleteComplaint);

// STATUS UPDATE
router.put("/status/:id", authMiddleware, roleMiddleware("admin"), updateStatus);

module.exports = router;