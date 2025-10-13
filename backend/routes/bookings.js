const express = require("express");
const router = express.Router();
const {
  createBooking,
  confirmPayment,
  listUserBookings,
} = require("../controllers/bookingController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, createBooking);
router.post("/confirm", auth, confirmPayment);
router.get("/mine", auth, listUserBookings);

module.exports = router;
