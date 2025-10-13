const express = require("express");
const router = express.Router();

router.use("/auth", require("./auth"));
router.use("/packages", require("./packages"));
router.use("/bookings", require("./bookings"));
router.use("/admin", require("./admin"));
router.use("/custom-requests", require("./customRequests"));

module.exports = router;
