const { User, Booking, TourPackage } = require("../models");

async function listUsers(req, res) {
  const users = await User.findAll();
  res.json(users);
}

async function listAllBookings(req, res) {
  const bookings = await Booking.findAll({ include: [TourPackage, User] });
  res.json(bookings);
}

async function updateBookingStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;
  const booking = await Booking.findByPk(id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });

  booking.status = status;
  await booking.save();
  res.json({ booking });
}

module.exports = { listUsers, listAllBookings, updateBookingStatus };
