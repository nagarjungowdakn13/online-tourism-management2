const express = require("express");
const router = express.Router();
const {
  listUsers,
  listAllBookings,
  updateBookingStatus,
} = require("../controllers/adminController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.get("/users", auth, role("admin"), listUsers);
router.get("/bookings", auth, role("admin"), listAllBookings);
router.put("/bookings/:id/status", auth, role("admin"), updateBookingStatus);

module.exports = router;
