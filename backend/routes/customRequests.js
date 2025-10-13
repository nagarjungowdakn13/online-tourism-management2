const express = require("express");
const router = express.Router();
const { createRequest } = require("../controllers/customRequestController");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, createRequest); // Authenticated users
router.post("/public", createRequest); // Anonymous requests

module.exports = router;
