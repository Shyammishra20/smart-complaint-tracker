const Complaint = require("../models/Complaint");
const getPriority = require("../utils/priorityHelper");

// CREATE COMPLAINT (with smart priority)
exports.createComplaint = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    const priority = getPriority(description);

    const complaint = new Complaint({
      title,
      description,
      category,
      priority,
      userId: req.user.id
    });

    await complaint.save();

    res.status(201).json({
      success: true,
      data: complaint
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET MY COMPLAINTS
exports.getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.user.id });
    res.json({ success: true, data: complaints });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET ALL COMPLAINTS (with filters + search)
exports.getAllComplaints = async (req, res) => {
  try {
    const { status, category, priority, search } = req.query;

    let query = {};

    if (status) query.status = status;
    if (category) query.category = category;
    if (priority) query.priority = priority;

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    const complaints = await Complaint.find(query)
      .populate("userId", "name email");

    res.json({ success: true, data: complaints });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE COMPLAINT
exports.updateComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    if (
      complaint.userId.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const updated = await Complaint.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({ success: true, data: updated });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE COMPLAINT
exports.deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    if (
      complaint.userId.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await complaint.deleteOne();

    res.json({ success: true, message: "Deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ADMIN STATUS UPDATE
exports.updateStatus = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    complaint.status = req.body.status;
    await complaint.save();

    res.json({ success: true, data: complaint });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ANALYTICS (ADMIN)
exports.getAnalytics = async (req, res) => {
  try {
    const total = await Complaint.countDocuments();
    const resolved = await Complaint.countDocuments({ status: "Resolved" });
    const pending = await Complaint.countDocuments({ status: "Pending" });

    res.json({
      success: true,
      data: {
        total,
        resolved,
        pending,
        resolvedPercentage: total ? (resolved / total) * 100 : 0
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};