import { Link, useNavigate } from "react-router-dom";

function Header({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        darkMode ? "navbar-dark navbar-dark-mode" : "navbar-light bg-light"
      }`}
    >
      <div className="container">
        <Link className="navbar-brand" to="/">
          OTMS
        </Link>
        <button
          className="btn btn-outline-secondary"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
        <div className="ms-auto">
          {localStorage.getItem("token") ? (
            <button className="btn btn-danger" onClick={logout}>
              Logout
            </button>
          ) : (
            <>
              <Link className="btn btn-primary me-2" to="/login">
                Login
              </Link>
              <Link className="btn btn-success" to="/signup">
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;
