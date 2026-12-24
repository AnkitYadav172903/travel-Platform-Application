import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <Link to="/">
            <img src="/images/logo.png" alt="ApnaVaas" className="footer-logo-img" />
            ApnaVaas
          </Link>
        </div>
        <ul className="footer-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} ApnaVaas. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;