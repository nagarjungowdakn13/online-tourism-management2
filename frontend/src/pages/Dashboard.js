import axios from "axios";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return; // redirect or stop if not logged in

    const fetchBookings = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/bookings/mine`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setBookings(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchBookings();
  }, [token]);

  return (
    <div>
      <h2>Your Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Package</th>
              <th>Start</th>
              <th>End</th>
              <th>Status</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.TourPackage ? b.TourPackage.destination : "N/A"}</td>
                <td>{b.startDate || "N/A"}</td>
                <td>{b.endDate || "N/A"}</td>
                <td>{b.status || "N/A"}</td>
                <td>${b.totalAmount || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Dashboard;
