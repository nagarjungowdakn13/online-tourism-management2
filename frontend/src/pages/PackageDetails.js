import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BookingForm from "../components/BookingForm";

function PackageDetails() {
  const { id } = useParams();
  const [pkg, setPkg] = useState(null);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_API_URL}/packages/${id}`)
      .then((res) => setPkg(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!pkg) return <p>Loading...</p>;

  return (
    <div>
      <h2>{pkg.destination}</h2>
      <p>{pkg.itinerary}</p>
      <p>
        <strong>Duration:</strong> {pkg.duration} days | <strong>Cost:</strong>{" "}
        ${pkg.cost}
      </p>
      <BookingForm pkg={pkg} />
    </div>
  );
}

export default PackageDetails;
