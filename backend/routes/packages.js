const express = require("express");
const router = express.Router();
const {
  listPackages,
  createPackage,
  updatePackage,
  deletePackage,
} = require("../controllers/packageController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.get("/", listPackages);
router.post("/", auth, role("admin"), createPackage);
router.put("/:id", auth, role("admin"), updatePackage);
router.delete("/:id", auth, role("admin"), deletePackage);

module.exports = router;
