import React from "react";
import logo from "../assets/logo.png";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom border-subtle ">
      <div className="container d-flex justify-content-between align-items-center">
        {/* Logo and Label on the left */}
        <div className="navbar-brand">
          <img
            src={logo}
            className="me-2"
            style={{ maxWidth: "20px" }}
            alt="Logo"
          />
          PCBuilders PH
        </div>

        {/* Collapsible Navbar Content */}
        <div className="d-flex mx-auto">
          <ul className="navbar-nav flex-row">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                PC Builder
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Parts Finder
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Services
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Buttons on the right */}
        <div className="d-flex">
          <button type="button" className="btn btn-outline-primary me-2 btn-sm">
            Call Now
          </button>
          <button type="button" className="btn btn-outline-secondary btn-sm">
            Get Quote
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Header;
