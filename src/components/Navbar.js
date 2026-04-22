import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>

      {/* BRAND */}
      <div className="navbar__brand">
        <span className="navbar__logo">CA</span>
        <span className="navbar__name">Chandrika Adadala</span>
      </div>

      {/* HAMBURGER */}
      <button
        className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* NAV LINKS */}
      <ul className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>

        {[
          { to: "/", label: "Home" },
          { to: "/about", label: "About" },
          { to: "/projects", label: "Projects" },
          { to: "/skills", label: "Skills" },
          { to: "/contact", label: "Contact" },
        ].map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `navbar__link ${isActive ? "navbar__link--active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          </li>
        ))}

        {/* RESUME (FIXED) */}
        <li>
          <NavLink
            to="/resume"
            className="navbar__link navbar__resume"
            onClick={() => setMenuOpen(false)}
          >
            Resume
          </NavLink>
        </li>

      </ul>
    </nav>
  );
};

export default Navbar;