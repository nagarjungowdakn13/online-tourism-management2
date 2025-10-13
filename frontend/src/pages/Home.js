import axios from "axios";
import { useEffect, useState } from "react";
import PackageCard from "../components/PackageCard";

function Home() {
  const [packages, setPackages] = useState([]);
  const [filters, setFilters] = useState({
    destination: "",
    minCost: "",
    maxCost: "",
    duration: "",
  });

  useEffect(() => {
    fetchPackages();
  }, [filters]);

  const fetchPackages = async () => {
    try {
      const params = {};
      Object.keys(filters).forEach((k) => {
        if (filters[k]) params[k] = filters[k];
      });
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/packages`, {
        params,
      });
      setPackages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div>
      <h2 className="mb-4">Tour Packages</h2>

      <div className="row mb-3">
        <div className="col-md-2">
          <input
            className="form-control"
            name="destination"
            placeholder="Destination"
            value={filters.destination}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-2">
          <input
            className="form-control"
            name="minCost"
            placeholder="Min Cost"
            value={filters.minCost}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-2">
          <input
            className="form-control"
            name="maxCost"
            placeholder="Max Cost"
            value={filters.maxCost}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-2">
          <input
            className="form-control"
            name="duration"
            placeholder="Days"
            value={filters.duration}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="row">
        {packages.map((pkg) => (
          <div className="col-md-4" key={pkg.id}>
            <PackageCard pkg={pkg} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
