import { NavLink, Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">LF</span>
          <span className="brand-text">Campus Lost &amp; Found</span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/browse"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Browse Items
          </NavLink>
          <NavLink
            to="/report"
            className={({ isActive }) => (isActive ? "nav-link nav-cta active" : "nav-link nav-cta")}
          >
            Report Item
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
