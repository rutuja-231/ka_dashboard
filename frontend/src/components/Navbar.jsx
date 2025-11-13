import "../App.css";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const links = [
    { name: "Attendance Overview", path: "/attendance" },
    { name: "Travel Analysis", path: "/travel" },
    { name: "Activity Performance", path: "/activity" },
    { name: "Region & Territory", path: "/region" },
  ];

  return (
    <nav className="navbar">
      <h1 className="navbar-title">KA Dashboard</h1>
      <div className="navbar-links">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`navbar-link ${
              location.pathname === link.path ? "active-link" : ""
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
