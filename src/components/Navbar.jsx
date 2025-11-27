// src/components/Navbar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="site-navbar">
      <div className="navbar-inner">
        {/* LEFT : LOGO */}
        <div className="navbar-left">
          <NavLink to="/" className="logo-link" aria-label="Home">
            <img
              src="/assets/logo/logo.png"
              alt="Eat Drink Travels Logo"
              className="site-logo"
              style={{
                height: "44px",
                width: "auto",
                maxWidth: "160px",
                objectFit: "contain",
                display: "block",
              }}
            />
          </NavLink>
        </div>

        {/* CENTER : NAV LINKS */}
        <nav className="navbar-center" aria-label="Primary">
          <ul className="nav-links">
            <li>
              <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
                About
              </NavLink>
            </li>

            <li>
              <NavLink to="/services" className={({ isActive }) => (isActive ? "active" : "")}>
                Services
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>
                Contact
              </NavLink>
            </li>

            <li>
              <NavLink to="/blog" className={({ isActive }) => (isActive ? "active" : "")}>
                Blog
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/apply"
                className={({ isActive }) =>
                  isActive ? "active nav-cta" : "nav-cta"
                }
              >
                Apply
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* RIGHT : (Reserved for future items like theme toggle) */}
        <div className="navbar-right" />
      </div>
    </header>
  );
}
