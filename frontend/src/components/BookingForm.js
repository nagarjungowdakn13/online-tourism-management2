import {
  CardElement,
  Elements,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";
import { useState } from "react";

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

function BookingForm({ pkg }) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm pkg={pkg} />
    </Elements>
  );
}

function CheckoutForm({ pkg }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [message, setMessage] = useState("");
  const stripe = useStripe();
  const elements = useElements();
  const token = localStorage.getItem("token");

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      // Create booking and get Stripe client secret
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/bookings`,
        { packageId: pkg.id, startDate, endDate },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const clientSecret = res.data.clientSecret;

      const card = elements.getElement(CardElement);
      const paymentRes = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card },
      });

      if (paymentRes.error) setMessage(paymentRes.error.message);
      else {
        await axios.post(
          `${process.env.REACT_APP_API_URL}/bookings/confirm`,
          {
            bookingId: res.data.booking.id,
            paymentIntentId: paymentRes.paymentIntent.id,
            status: paymentRes.paymentIntent.status,
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setMessage("Payment Successful! Booking Confirmed.");
      }
    } catch (err) {
      setMessage("Booking failed");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleBooking}>
      <input
        type="date"
        className="form-control mb-2"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
        required
      />
      <input
        type="date"
        className="form-control mb-2"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
        required
      />
      <CardElement className="mb-2" />
      <button className="btn btn-primary w-100" type="submit">
        Book & Pay
      </button>
      {message && <p className="mt-2">{message}</p>}
    </form>
  );
}

export default BookingForm;
