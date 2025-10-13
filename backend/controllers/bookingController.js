const { Booking, TourPackage, Payment } = require("../models");
const { createPaymentIntent } = require("../utils/stripe");

async function createBooking(req, res) {
  const { packageId, startDate, endDate } = req.body;
  const tour = await TourPackage.findByPk(packageId);
  if (!tour) return res.status(404).json({ message: "Package not found" });

  const totalAmount = tour.cost;
  const booking = await Booking.create({
    startDate,
    endDate,
    totalAmount,
    UserId: req.user.id,
    TourPackageId: packageId,
  });

  const paymentIntent = await createPaymentIntent(totalAmount);

  res.json({ booking, clientSecret: paymentIntent.client_secret });
}

async function confirmPayment(req, res) {
  const { bookingId, paymentIntentId, status } = req.body;
  const booking = await Booking.findByPk(bookingId);
  if (!booking) return res.status(404).json({ message: "Booking not found" });

  const payment = await Payment.create({
    amount: booking.totalAmount,
    stripePaymentId: paymentIntentId,
    status,
    BookingId: bookingId,
  });

  if (status === "succeeded") booking.status = "approved";
  else booking.status = "pending";
  await booking.save();

  res.json({ booking, payment });
}

async function listUserBookings(req, res) {
  const bookings = await Booking.findAll({
    where: { UserId: req.user.id },
    include: [TourPackage, Payment],
  });
  res.json(bookings);
}

module.exports = { createBooking, confirmPayment, listUserBookings };
