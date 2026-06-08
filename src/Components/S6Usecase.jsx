import { useEffect, useState } from "react";
import "../Style/S6Usecase.css";

import img1 from "../assets/Usecase/realstate.jpg";
import img2 from "../assets/Usecase/use3.jpg";
import img3 from "../assets/Usecase/use1.jpg";
import bgVideo from "../assets/Usecase/bg_use.mp4";

const useCases = [
  {
    badge: "MGX COIN — USE CASES",
    titleMain: "REAL ESTATE & RWA",
    titleSpan: "TOKENIZATION",
    description:
      "MGX Coin enables blockchain-based real estate tokenization, allowing users to invest in property through fractional ownership.",
    points: [
      "Buy and trade real estate fractions using MGX Coin",
      "Transparent, secure, and borderless transactions",
      "Increased liquidity for traditionally illiquid assets",
    ],
    image: img1,
  },
  {
    badge: "MGX COIN — USE CASES",
    titleMain: "AI-POWERED DIGITAL ",
    titleSpan: "ASSETS",
    description:
      "MGX Coin powers AI-driven digital ecosystems with decentralized ownership and automation.",
    points: [
      "Tokenized AI services",
      "Secure AI data ownership",
      "Decentralized AI transactions",
    ],
    image: img2,
  },
  {
    badge: "MGX COIN — USE CASES",
    titleMain: "METAVERSE & VIRTUAL ",
    titleSpan: "ECONOMY",
    description:
      "MGX Coin fuels immersive metaverse economies with virtual land and NFT ownership.",
    points: [
      "Virtual land ownership",
      "NFT-based digital identity",
      "Cross-platform payments",
    ],
    image: img3,
  },
];

const UseCaseSection = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % useCases.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="usecase-wrapper" id="usecase">
      {/* VIDEO BACKGROUND */}
      <video
        className="usecase-video"
        src={bgVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="usecase-inner">
        <div className="usecase-container">
          {/* LEFT */}
          <div className="usecase-left">
            <div className="usecase-stack">
              {useCases.map((item, index) => {
                const position =
                  index === active
                    ? "center"
                    : index === (active + 1) % useCases.length
                    ? "bottom"
                    : "top";

                return (
                  <div key={index} className={`stack-card ${position}`}>
                    <img src={item.image} alt={item.titleMain} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT */}
          <div className="usecase-right">
            <div className="usecase-content-box">
              <span className="badge">{useCases[active].badge}</span>

              <h2>
                {useCases[active].titleMain}
                <br />
                <span>{useCases[active].titleSpan}</span>
              </h2>

              <p>{useCases[active].description}</p>

              <ul className="usecase-list">
                    {useCases[active].points.map((p, i) => (
                        <li key={i}>{p}</li>
                    ))}
                </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCaseSection;


