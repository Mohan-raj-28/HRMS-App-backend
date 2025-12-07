const express = require("express");
const router = express.Router();

// ✅ Get profile
router.get("/profile", async (req, res) => {
  try {
    res.json({
      status: "success",
      data: {
        name: "Employee",
        email: "employee@company.com"
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Get attendance
router.get("/attendance", async (req, res) => {
  try {
    const attendance = generateDummyEmployeeAttendance(20);
    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Get leave balance
router.get("/leave-balance", async (req, res) => {
  try {
    res.json({
      status: "success",
      data: {
        annualLeave: 18,
        sickLeave: 10,
        casualLeave: 6
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Helper function for dummy data
function generateDummyEmployeeAttendance(count) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: Math.random() > 0.1 ? "Present" : "Absent",
      checkIn: "09:00",
      checkOut: "17:30"
    });
  }
  return data;
}

module.exports = router;