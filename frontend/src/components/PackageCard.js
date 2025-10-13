import { Link } from "react-router-dom";

function PackageCard({ pkg }) {
  return (
    <div className="card mb-3 shadow-sm" style={{ maxWidth: "540px" }}>
      <div className="row g-0">
        {pkg.image && (
          <div className="col-md-4">
            <img
              src={pkg.image}
              className="img-fluid rounded-start"
              alt={pkg.destination}
            />
          </div>
        )}
        <div className="col-md-8">
          <div className="card-body">
            <h5 className="card-title">{pkg.destination}</h5>
            <p className="card-text">{pkg.itinerary.slice(0, 100)}...</p>
            <p className="card-text">
              <small className="text-muted">
                {pkg.duration} days | ${pkg.cost}
              </small>
            </p>
            <Link to={`/packages/${pkg.id}`} className="btn btn-primary btn-sm">
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PackageCard;
