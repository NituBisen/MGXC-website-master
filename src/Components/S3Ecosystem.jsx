import { useEffect, useState } from "react";
import "../Style/S3Ecosystem.css";
import centerImg from "../assets/eco/center.png";
import scrollImg from "../assets/eco/scroll down.png"; 
import ecoVideo from "../assets/eco/r-video.mp4"; 
import ecoVideo3 from "../assets/eco/Smart Staking video.mp4"; 
import ecoVideo2 from "../assets/eco/network.mp4"; 
import centerImg2 from "../assets/eco/Unified Network.jpg";
import centerImg3 from "../assets/eco/stacking.png";

const data = [
  {
    title: "AI Intelligence",
    desc: "AI-driven tools & automation for smarter insights and faster decision-making.",
    centerImg: centerImg,
    rightVideo: ecoVideo
  },
  {
    title: "Unified Network",
    desc: "A seamless Web3 infrastructure connecting users, assets, and utilities.",
    centerImg: centerImg2,
    rightVideo: ecoVideo2
  },
  {
    title: "Smart Staking",
    desc: "Optimized staking models with secure, sustainable reward mechanisms.",
    centerImg: centerImg3,
    rightVideo: ecoVideo3
  }
];

export default function EcosystemSection() {
  const [items, setItems] = useState(data);

  // 🔥 PRELOAD IMAGES & VIDEOS (ADDED)
  useEffect(() => {
    data.forEach(item => {
      const img = new Image();
      img.src = item.centerImg;

      const video = document.createElement("video");
      video.src = item.rightVideo;
      video.preload = "auto";
    });
  }, []);

  const scrollDown = () => {
    setItems(prev => {
      const arr = [...prev];
      const first = arr.shift();
      arr.push(first);
      return arr;
    });
  };

  /* AUTO SCROLL */
  useEffect(() => {
    const timer = setInterval(scrollDown, 5000);
    return () => clearInterval(timer);
  }, []);

  const activeItem = items[0];

  return (
    <>
      <section className="eco-section" id="ecosystem">
        <div className="eco-container">

          <div className="max-w-6xl mx-auto text-center mb-4">
            <div className="inline-block mb-2 px-20 py-2 rounded-full 
              bg-gradient-to-b from-[#222325] to-[#151515] 
              border border-[#FFCC66] text-[#FFCC66] 
              text-xs sm:text-sm tracking-widest uppercase">
              MGXVERSE ECOSYSTEM
            </div>
          </div>

          {/* TOP */}
          <div className="eco-top">
            <div className="eco-head">
              <h2 className="eco-heading">
                THE COMPLETE MGXVERSE ECOSYSTEM
              </h2>
              <p className="eco-para">
                MGXVERSE unites Web3, AI, and RWA into one powerful ecosystem
                built for global investors and creators.
              </p>
            </div>
          </div>

          {/* MAIN */}
          <div className="eco-main">

            {/* LEFT */}
            <div className="eco-left">
              {items.map((item, i) => (
                <div className={`eco-box ${i === 0 ? "active" : ""}`} key={i}>
                  <h4 className="eco-h">{item.title}</h4>
                  {i === 0 && <p className="eco-pa">{item.desc}</p>}
                </div>
              ))}
            </div>

            {/* CENTER */}
            <div className="eco-center">
              <img
                key={activeItem.centerImg}
                src={activeItem.centerImg}
                alt="Ecosystem Core" className="center-img"
              />
            </div>

            {/* RIGHT */}
            <div className="eco-right">
              <video
                key={activeItem.rightVideo}
                className="eco-video"
                src={activeItem.rightVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
              />

              <img
                src={scrollImg}
                alt="Scroll Down"
                className="scroll-img"
                onClick={scrollDown}
              />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
