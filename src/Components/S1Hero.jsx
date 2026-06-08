import { motion } from "framer-motion";
import "../Style/S1Hero.css";
import { FiDownload } from "react-icons/fi";
import Header from "../Directives/Header.jsx"

import estate from "../assets/hero/house 1.png";
import token from "../assets/hero/center.png";
import ai from "../assets/hero/right3.png";

export default function Hero() {
  return (
    
    <>
      <div className="main-hero">
        <Header />
        <section className="hero-section">
          <div className="hero-wrapper">
            {/* Badge */}
            <div className="hero-badge">
              BUILT ON WEB3, POWERED BY YOU
            </div>

            {/* Heading */}
            <h2 className="hero-title">
              MGXVERSE - The Future Of Web3, 
              {/* <br /> */}
              <span> Real Estate & AI</span>
            </h2>

            {/* Description */}
            <p className="hero-description">
              A global digital ecosystem transforming Real Estate Tokenization,
              AI utilities, DeFi rewards, and next-generation blockchain
              applications.
            </p>

            {/* Buttons */}
              <a
                href="https://mgx.gitbook.io/mgx-docs/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-button"
                style={{ textDecoration: "none" }}
              >
                <div className="btn-text">
                  <div className="h-icon">
                    <FiDownload size={24} />
                  </div>
                  <p className="p-text">Access MGXC Investor Document</p>
                </div>

                <button className="btn-primary" type="button">
                  GET EARLY ACCESS
                </button>
              </a>

            {/* Note */}
            <p className="hero-note">
              Introducing MGX Coin (MGXC) - the premium utility token built on
              <span> Binance Smart Chain.</span>
            </p>

          </div>
            <div className="hero-visuals">

              <motion.img
                src={estate}
                className="visual left"
                alt="Real Estate"
                animate={{ y: [0, -25, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.img
                src={token}
                className="visual center"
                alt="MOX Token"
                style={{
                  width: "231px",
                  height: "291px",
                  display: "block",
                  objectFit: "contain"
                }}
                animate={{
                  y: [-10, 0, -10]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />


              {/* <motion.img
                src={token}
                className="visual center"
                alt="MOX Token"
                animate={{
                  y: [-10, 0, -10]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              /> */}

              <motion.img
                src={ai}
                className="visual right"
                alt="AI"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

        
        </section>
      </div>
      
    </>
  );
}

