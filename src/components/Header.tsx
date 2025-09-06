import React from "react";
import logo from "../assets/logo.png";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        {/* Logo and Label on the left */}
        <div className="navbar-brand d-flex align-items-center">
          <img
            src={logo}
            className="me-2"
            style={{ maxWidth: "20px" }}
            alt="Logo"
          />
          PC Build PH
        </div>

        {/* Navbar Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav mx-auto">
            {/* Links in the middle */}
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
          </div>

          {/* Buttons on the right */}
          <div className="navbar-nav ms-auto">
            <button type="button" className="btn btn-outline-primary me-2">
              Call Now
            </button>
            <button type="button" className="btn btn-outline-secondary">
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;
