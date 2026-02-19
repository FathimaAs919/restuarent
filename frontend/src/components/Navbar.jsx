import { useState } from "react";
import "../styles/navbar.css";
import logo from "../assets/logo.jpg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-content">

        {/* LOGO */}
        <div className="logo">
          <img src={logo} alt="Deep Net Soft Logo" />
        </div>

        {/* NAV LINKS */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>Home</li>
          <li className="active">Menu</li>
          <li>Make a Reservation</li>
          <li>Contact Us</li>
        </ul>

        {/* HAMBURGER BUTTON */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <div></div>
          <div></div>
          <div></div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
