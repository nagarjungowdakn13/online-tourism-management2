const { TourPackage } = require("../models");

// List all packages with optional filters
async function listPackages(req, res) {
  const { destination, minCost, maxCost, duration } = req.query;
  const where = {};
  if (destination) where.destination = destination;
  if (duration) where.duration = duration;
  if (minCost || maxCost) where.cost = {};
  if (minCost) where.cost[Op.gte] = parseFloat(minCost);
  if (maxCost) where.cost[Op.lte] = parseFloat(maxCost);

  const packages = await TourPackage.findAll({ where });
  res.json(packages);
}

// Admin CRUD
async function createPackage(req, res) {
  try {
    const pkg = await TourPackage.create(req.body);
    res.json(pkg);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

async function updatePackage(req, res) {
  try {
    const pkg = await TourPackage.findByPk(req.params.id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    await pkg.update(req.body);
    res.json(pkg);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

async function deletePackage(req, res) {
  try {
    const pkg = await TourPackage.findByPk(req.params.id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    await pkg.destroy();
    res.json({ message: "Package deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

module.exports = { listPackages, createPackage, updatePackage, deletePackage };
