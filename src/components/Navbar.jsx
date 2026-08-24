import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <Link to="/" className="logo">
        <h1>MIRRORA</h1>
        <span>MIRROR HOUSE</span>
      </Link>

      <nav>
        <Link to="/collection">Collection</Link>
        <Link to="/custom">Custom</Link>
        <Link to="/events">Events</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <button
        className="admin-button"
        onClick={() => navigate("/admin")}
      >
        Admin
      </button>
    </div>
  );
}

export default Navbar;
