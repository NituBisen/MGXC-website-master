import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';
import '../Style/Header.css';
import { HashLink } from "react-router-hash-link";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header id="header" className="header">
        <div className="logo">
          <HashLink to="/#">
            <img src={logo} alt="Logo" />
          </HashLink>
        </div>

        <nav className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul onClick={() => setIsMobileMenuOpen(false)}>
            <li>
              <HashLink
                to="/#"
                end
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                HOME
              </HashLink>
            </li>

           <li>
  <HashLink smooth to="/#ecosystem">
    Ecosystem
  </HashLink>
</li>

            <li>
              <HashLink
                to="/#usecase"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                Use Case
              </HashLink>
            </li>

            <li>
              <HashLink
                to="/#roadmap"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                Roadmap
              </HashLink>
            </li>

            <li>
              <HashLink
                to="/#tokenomics"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                Tokenomics
              </HashLink>
            </li>
          </ul>
        </nav>

        <a
          href="https://buy.mgxverse.io/"
          target="_blank"
          rel="noopener noreferrer"
          className="buy-token-btn"
          style={{
            textDecoration: "none",
            color: "#151515",
            fontFamily: "Parkinsans, sans-serif",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          Buy Now
        </a>

        <div
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="hamburger-icon"></span>
        </div>
      </header>
    </>
  );
}

export default Navbar;

