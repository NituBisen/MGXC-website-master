import React from "react";
import "../Style/Footer.css";
import logo from "../assets/logo.png"; 
import { HashLink } from "react-router-hash-link";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Top Section */}
      <div className="footer-top">
        {/* Brand */}
        <div className="footer-col brand">
          <div className="brand-header">
            <img src={logo} alt="MOXCOIN" />
          </div>
          <p>
            MGXCOIN blends AI, Web3, and advanced blockchain technology
            to deliver a faster, more secure, and smarter digital
            trading experience.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>
             <HashLink
                            to="/#"
                          >
                            Home
                          </HashLink>
                          </li>
           <li>
                <HashLink
                            to="/#about"
                            
                          >
                            About Us
                          </HashLink>
                          </li>
                          <li>
                <HashLink
                            to="/#utility"
                           
                          >
                            MGX Utilities
                          </HashLink>
                          </li>
                          <li>
                <HashLink
                            to="/#tokenomics"
                            
                          >
                            Tokenomics
                          </HashLink>
                          </li>
                          <li>
                <Link
                            to="/privacy"
                          >
                            Privacy Policy
                          </Link>
                          </li>
                          <li>
                <Link
                            to="/terms"
                          >
                            Terms & Conditions
                          </Link>
                          </li>
          </ul>
        </div>

        {/* Legal */}
        <div className="footer-col">
          <h4>Legal</h4>
          <ul>
              <HashLink
                            to="/#presale"
                           
                          >
            <li>Presale Information</li>
            </HashLink>
            <li>
                <HashLink
                            to="/#roadmap"

                          >
                            Roadmap
                          </HashLink>
                          </li>
            <li>Contact Us</li>
            <HashLink
                            to="https://mgx.gitbook.io/mgx-docs/" target="_blank"
                          >
            <li>Whitepaper</li>
            </HashLink>
            <li>
              <Link
                to="/disclaimer"
              >
              Disclaimer
            </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>Address: [Insert Company Address]</p>
          <p>Email: support@mgxcoin.com</p>
          <p>Phone: [Insert Phone Number]</p>
        </div>
      </div>

      {/* Divider */}
      <div className="footer-divider"></div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 All rights reserved.</p>
      </div>

      {/* Background Text */}
      <div className="footer-bg-text">MGXCOIN</div>
    </footer>
  );
};

export default Footer;
