// // // import React, { useState, useEffect, useCallback } from "react";
// // // // ASSETS IMPORT
// // // import videoFile from "../assets/Roadmap/VIDEO.mp4"; 
// // // import frameImg from "../assets/Roadmap/Background (2).png"; 
// // // import "../Style/S11Roadmap.css";

// // // const Roadmap = () => {
// // //   const [phases, setPhases] = useState([
// // //     {
// // //       id: 3,
// // //       phase: "PHASE 3",
// // //       duration: "MONTH 12-18",
// // //       title: "SCALE & MATURITY",
// // //       items: ["Enterprise RWA Engine", "MOXVERSE Super App", "Global Partnerships"],
// // //     },
// // //     {
// // //       id: 1,
// // //       phase: "PHASE 1",
// // //       duration: "MONTH 1-3",
// // //       title: "FOUNDATION",
// // //       items: ["Tokenomics & Smart Contract Audits", "MOX Wallet V1", "RWA & AI Core Development"],
// // //     },
// // //     {
// // //       id: 2,
// // //       phase: "PHASE 2",
// // //       duration: "MONTH 3-6",
// // //       title: "PRESALE & EARLY UTILITIES",
// // //       items: ["Tiered Presale Launch", "MOX Staking (Phase 1)", "Wallet V2 Payments"],
// // //     },
// // //   ]);

// // //   const nextCard = useCallback(() => {
// // //     setPhases((prev) => {
// // //       const newArr = [...prev];
// // //       const first = newArr.shift();
// // //       newArr.push(first);
// // //       return newArr;
// // //     });
// // //   }, []);

// // //   const handleCardClick = (index) => {
// // //     if (index === 0) {
// // //       setPhases((prev) => {
// // //         const newArr = [...prev];
// // //         const last = newArr.pop();
// // //         newArr.unshift(last);
// // //         return newArr;
// // //       });
// // //     }
// // //     if (index === 2) nextCard();
// // //   };

// // //   useEffect(() => {
// // //     const interval = setInterval(nextCard, 4000);
// // //     return () => clearInterval(interval);
// // //   }, [nextCard]);

// // //   return (
// // //     <section className="roadmap-section">
// // //       <div className="roadmap-header">
// // //         <div className="roadmap-tag">ROADMAP</div>
// // //         <h1 className="roadmap-heading">From Real-World Assets to a <br /> Global Web3 Economy</h1>
// // //       </div>

// // //       <div className="video-container">
// // //         {/* Layer 1: Image (Bottom) */}
// // //         <img src={frameImg} alt="frame" className="frame-underlay" />
        
// // //         {/* Layer 2: Video (On Top of Image) */}
// // //         <video autoPlay loop muted playsInline className="bg-video-top">
// // //           <source src={videoFile} type="video/mp4" />
// // //         </video>

// // //         {/* Layer 3: Cards (Topmost) */}
// // //         <div className="overlay-content">
// // //           <div className="cards-wrapper">
// // //             {phases.map((item, index) => (
// // //               <div
// // //                 key={item.id}
// // //                 className={`roadmap-card ${index === 1 ? "active" : "inactive"}`}
// // //                 onClick={() => handleCardClick(index)}
// // //               >
// // //                 <div className="card-inner">
// // //                   <div className="card-top">
// // //                     <span className="phase-text">{item.phase}</span>
// // //                     <span className="month-text">{item.duration}</span>
// // //                   </div>
// // //                   <h2 className="card-title">{item.title}</h2>
// // //                   <ul className="card-list">
// // //                     {item.items.map((point, i) => (
// // //                       <li key={i}>{point}</li>
// // //                     ))}
// // //                   </ul>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // };

// // // export default Roadmap;






// // import React, { useState, useEffect, useCallback } from "react";
// // // ASSETS IMPORT
// // import videoFile from "../assets/Roadmap/VIDEO.mp4"; 
// // import frameImg from "../assets/Roadmap/Background (2).png"; 
// // // Background Images
// // import defaultImg from "../assets/Roadmap/activecard.png"; // Inactive bg
// // import activeImg1 from "../assets/Roadmap/inactive.png";  // Active bg for Phase 1
// // import activeImg2 from "../assets/Roadmap/inactive.png";  // Active bg for Phase 2
// // import activeImg3 from "../assets/Roadmap/inactive.png";  // Active bg for Phase 3

// // import "../Style/S11Roadmap.css";

// // const Roadmap = () => {
// //   const [phases, setPhases] = useState([
// //     {
// //       id: 3,
// //       phase: "PHASE 3",
// //       duration: "MONTH 12-18",
// //       title: "SCALE & MATURITY",
// //       items: ["Enterprise RWA Engine", "MOXVERSE Super App", "Global Partnerships"],
// //       activeBg: activeImg3, 
// //     },
// //     {
// //       id: 1,
// //       phase: "PHASE 1",
// //       duration: "MONTH 1-3",
// //       title: "FOUNDATION",
// //       items: ["Tokenomics & Smart Contract Audits", "MOX Wallet V1", "RWA & AI Core Development"],
// //       activeBg: activeImg1, 
// //     },
// //     {
// //       id: 2,
// //       phase: "PHASE 2",
// //       duration: "MONTH 3-6",
// //       title: "PRESALE & EARLY UTILITIES",
// //       items: ["Tiered Presale Launch", "MOX Staking (Phase 1)", "Wallet V2 Payments"],
// //       activeBg: activeImg2, 
// //     },
// //   ]);

// //   const nextCard = useCallback(() => {
// //     setPhases((prev) => {
// //       const newArr = [...prev];
// //       const first = newArr.shift();
// //       newArr.push(first);
// //       return newArr;
// //     });
// //   }, []);

// //   const handleCardClick = (index) => {
// //     if (index === 0) {
// //       setPhases((prev) => {
// //         const newArr = [...prev];
// //         const last = newArr.pop();
// //         newArr.unshift(last);
// //         return newArr;
// //       });
// //     }
// //     if (index === 2) nextCard();
// //   };

// //   useEffect(() => {
// //     const interval = setInterval(nextCard, 4000);
// //     return () => clearInterval(interval);
// //   }, [nextCard]);

// //   return (
// //     <section className="roadmap-section">
// //       <div className="roadmap-header">
// //         <div className="roadmap-tag">ROADMAP</div>
// //         <h1 className="roadmap-heading">From Real-World Assets to a <br /> Global Web3 Economy</h1>
// //       </div>

// //       <div className="video-container">
// //         <img src={frameImg} alt="frame" className="frame-underlay" />
// //         <video autoPlay loop muted playsInline className="bg-video-top">
// //           <source src={videoFile} type="video/mp4" />
// //         </video>

// //         <div className="overlay-content">
// //           <div className="cards-wrapper">
// //             {phases.map((item, index) => {
// //               const isActive = index === 1;
// //               return (
// //                 <div
// //                   key={item.id}
// //                   className={`roadmap-card ${isActive ? "active" : "inactive"}`}
// //                   onClick={() => handleCardClick(index)}
// //                   style={{
// //                     // Jab active ho toh item.activeBg, varna defaultImg
// //                     backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(${isActive ? item.activeBg : defaultImg})`,
// //                     backgroundSize: 'cover',
// //                     backgroundPosition: 'center'
// //                   }}
// //                 >
// //                   <div className="card-inner">
// //                     <div className="card-top">
// //                       <span className="phase-text">{item.phase}</span>
// //                       <span className="month-text">{item.duration}</span>
// //                     </div>
// //                     <h2 className="card-title">{item.title}</h2>
// //                     <ul className="card-list">
// //                       {item.items.map((point, i) => (
// //                         <li key={i}>{point}</li>
// //                       ))}
// //                     </ul>
// //                   </div>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Roadmap;












// // import React, { useState, useEffect, useCallback } from "react";

// // // VIDEO
// // import videoFile from "../assets/Roadmap/VIDEO.mp4";

// // // CARD BACKGROUNDS
// // import defaultImg from "../assets/Roadmap/activecard.png";
// // import activeImg1 from "../assets/Roadmap/inactive.png";
// // import activeImg2 from "../assets/Roadmap/inactive.png";
// // import activeImg3 from "../assets/Roadmap/inactive.png";

// // import "../Style/S11Roadmap.css";

// // const Roadmap = () => {
// //   const [phases, setPhases] = useState([
// //     {
// //       id: 3,
// //       phase: "PHASE 3",
// //       duration: " MONTH 12-18",
// //       title: "SCALEBILITY",
// //       items: ["Enterprise RWA Engine", "MGXVERSE Super App", "Global Partnerships"],
// //       activeBg: activeImg3,
// //     },
// //     {
// //       id: 1,
// //       phase: "PHASE 1",
// //       duration: " MONTH 1-3",
// //       title: "FOUNDATION",
// //       items: ["Tokenomics & Smart Contract Audits", "MGX Wallet V1", "RWA & AI Core Development"],
// //       activeBg: activeImg1,
// //     },
// //     {
// //       id: 2,
// //       phase: "PHASE 2",
// //       duration: " MONTH 3-6",
// //       title: "GLOBAL MARKETS",
// //       items: ["Tiered Presale Launch", "MGX Staking (Phase 1)", "Wallet V2 Payments"],
// //       activeBg: activeImg2,
// //     },
// //   ]);

// //   const nextCard = useCallback(() => {
// //     setPhases((prev) => {
// //       const newArr = [...prev];
// //       const first = newArr.shift();
// //       newArr.push(first);
// //       return newArr;
// //     });
// //   }, []);

// //   const handleCardClick = (index) => {
// //     if (index === 0) {
// //       setPhases((prev) => {
// //         const newArr = [...prev];
// //         const last = newArr.pop();
// //         newArr.unshift(last);
// //         return newArr;
// //       });
// //     }
// //     if (index === 2) nextCard();
// //   };

// //   useEffect(() => {
// //     const interval = setInterval(nextCard, 4000);
// //     return () => clearInterval(interval);
// //   }, [nextCard]);

// //   return (
// //     <section className="roadmap-section">
// //       <div className="roadmap-header">
// //         <div className="roadmap-tag">ROADMAP</div>
// //         <h1 className="roadmap-heading">
// //           From Real-World Assets to a <br /> Global Web3 Economy
// //         </h1>
// //       </div>

// //       <div className="video-container">
// //         <video autoPlay loop muted playsInline className="bg-video">
// //           <source src={videoFile} type="video/mp4" />
// //         </video>

// //         <div className="overlay-content">
// //           <div className="cards-wrapper">
// //             {phases.map((item, index) => {
// //               const isActive = index === 1;
// //               return (
// //                 <div
// //                   key={item.id}
// //                   className={`roadmap-card ${isActive ? "active" : "inactive"}`}
// //                   onClick={() => handleCardClick(index)}
// //                   style={{
// //                     // backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.85)), url(${isActive ? item.activeBg : defaultImg})`,
// //                     backgroundImage: ` #8B8B8B url(${isActive ? item.activeBg : defaultImg})`,

// //                     backgroundSize: "cover",
// //                     backgroundPosition: "center",
// //                   }}
// //                 >
// //                   <div className="card-inner">
// //                     <div className="card-top">
// //                       <span className="phase-text">{item.phase}</span>
// //                       <span className="month-text">{item.duration}</span>
// //                     </div>
// //                     <h2 className="card-title">{item.title}</h2>
// //                     <ul className="card-list">
// //                       {item.items.map((point, i) => (
// //                         <li key={i}>{point}</li>
// //                       ))}
// //                     </ul>
// //                   </div>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Roadmap;






// // import React, { useState, useEffect, useCallback } from "react";

// // // VIDEO
// // import videoFile from "../assets/Roadmap/VIDEO.mp4";

// // // CARD BACKGROUNDS
// // import inactiveBg from "../assets/Roadmap/inactive.png";
// // import activeBg from "../assets/Roadmap/activecard.png";

// // import "../Style/S11Roadmap.css";

// // const Roadmap = () => {
// //   const [phases, setPhases] = useState([
// //     {
// //       id: 3,
// //       phase: "PHASE 3",
// //       duration: "MONTH 12-18",
// //       title: "SCALABILITY",
// //       items: ["Enterprise RWA Engine", "MGXVERSE Super App", "Global Partnerships"],
// //     },
// //     {
// //       id: 1,
// //       phase: "PHASE 1",
// //       duration: "MONTH 1-3",
// //       title: "FOUNDATION",
// //       items: ["Tokenomics & Smart Contract Audits", "MGX Wallet V1", "RWA & AI Core Development"],
// //     },
// //     {
// //       id: 2,
// //       phase: "PHASE 2",
// //       duration: "MONTH 3-6",
// //       title: "GLOBAL MARKETS",
// //       items: ["Tiered Presale Launch", "MGX Staking (Phase 1)", "Wallet V2 Payments"],
// //     },
// //   ]);

// //   const nextCard = useCallback(() => {
// //     setPhases((prev) => {
// //       const arr = [...prev];
// //       arr.push(arr.shift());
// //       return arr;
// //     });
// //   }, []);

// //   const handleCardClick = (index) => {
// //     if (index === 0) {
// //       setPhases((prev) => {
// //         const arr = [...prev];
// //         arr.unshift(arr.pop());
// //         return arr;
// //       });
// //     }
// //     if (index === 2) nextCard();
// //   };

// //   useEffect(() => {
// //     const timer = setInterval(nextCard, 4000);
// //     return () => clearInterval(timer);
// //   }, [nextCard]);

// //   return (
// //     <section className="roadmap-section">
// //       <div className="roadmap-header">
// //         <div className="roadmap-tag">ROADMAP</div>
// //         <h1 className="roadmap-heading">
// //           From Real-World Assets to a <br /> Global Web3 Economy
// //         </h1>
// //       </div>

// //       <div className="video-container">
// //         <video autoPlay loop muted playsInline className="bg-video">
// //           <source src={videoFile} type="video/mp4" />
// //         </video>

// //         <div className="overlay-content">
// //           <div className="cards-wrapper">
// //             {phases.map((item, index) => {
// //               const isActive = index === 1;

// //               return (
// //                 <div
// //                   key={item.id}
// //                   className={`roadmap-card ${isActive ? "active" : "inactive"}`}
// //                   onClick={() => handleCardClick(index)}
// //                   style={{
// //                     backgroundImage: `url(${isActive ? activeBg : inactiveBg})`,
// //                   }}
// //                 >
// //                   <div className="card-inner">
// //                     <div className="card-top">
// //                       <span className="phase-text">{item.phase}</span>
// //                       <span className="month-text">{item.duration}</span>
// //                     </div>

// //                     <h2 className="card-title">{item.title}</h2>


// //                     <ul className="card-list">
// //                       {item.items.map((point, i) => (
// //                         <li key={i}>{point}</li>
// //                       ))}
// //                     </ul>
// //                   </div>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Roadmap;




// import React, { useState, useEffect, useCallback } from "react";
// import videoFile from "../assets/Roadmap/VIDEO.mp4";
// import "../Style/S11Roadmap.css";

// const Roadmap = () => {
//   const [phases, setPhases] = useState([
//     {
//       id: 3,
//       phase: "PHASE 3",
//       duration: "MONTH 12-18",
//       title: "SCALABILITY",
//       items: ["Enterprise RWA Engine", "MGXVERSE Super App", "Global Partnerships"],
//     },
//     {
//       id: 1,
//       phase: "PHASE 1",
//       duration: "MONTH 1-3",
//       title: "FOUNDATION",
//       items: ["Tokenomics & Smart Contract Audits", "MGX Wallet V1", "RWA & AI Core Development"],
//     },
//     {
//       id: 2,
//       phase: "PHASE 2",
//       duration: "MONTH 3-6",
//       title: "GLOBAL MARKETS",
//       items: ["Tiered Presale Launch", "MGX Staking (Phase 1)", "Wallet V2 Payments"],
//     },
//   ]);

//   // Encoded SVG to be used as a background image
//   const svgCardBg = `url("data:image/svg+xml,%3Csvg width='400' height='200' viewBox='0 0 400 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3CradialGradient id='bgGradient' cx='50%25' cy='50%25' r='50%25' fx='50%25' fy='50%25'%3E%3Cstop offset='0%25' style='stop-color:%231a1a1a; stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23050505; stop-opacity:1' /%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath d='M 20,10 Q 200,20 380,10 Q 390,10 390,20 L 390,180 Q 390,190 380,190 Q 200,180 20,190 Q 10,190 10,180 L 10,20 Q 10,10 20,10 Z' fill='url(%23bgGradient)' stroke='%23d4af37' stroke-width='2' stroke-linejoin='round'/%3E%3C/svg%3E")`;
// <svg width="400" height="200" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
//   <defs>
//     <radialGradient id="bgGradient" cx="50%" cy="50%" r="50%">
//       <stop offset="0%" style="stop-color:#1a1a1a; stop-opacity:1" />
//       <stop offset="100%" style="stop-color:#050505; stop-opacity:1" />
//     </radialGradient>
//   </defs>

//   <path 
//     d="M 20,10 
//        Q 200,22 380,10 
//        Q 390,10 390,20 
//        L 390,180 
//        Q 390,190 380,190 
//        Q 200,178 20,190 
//        Q 10,190 10,180 
//        L 10,20 
//        Q 10,10 20,10 
//        Z" 
//     fill="url(#bgGradient)" 
//     stroke="#d4af37" 
//     stroke-width="2"
//   />

//   <path 
//     d="M 25,16 
//        Q 200,26 375,16 
//        Q 384,16 384,25 
//        L 384,175 
//        Q 384,184 375,184 
//        Q 200,174 25,184 
//        Q 16,184 16,175 
//        L 16,25 
//        Q 16,16 25,16 
//        Z" 
//     fill="none" 
//     stroke="#f1d592" 
//     stroke-width="1" 
//     opacity="0.6"
//   />
// </svg>
//   const nextCard = useCallback(() => {
//     setPhases((prev) => {
//       const arr = [...prev];
//       arr.push(arr.shift());
//       return arr;
//     });
//   }, []);

//   const handleCardClick = (index) => {
//     if (index === 0) {
//       setPhases((prev) => {
//         const arr = [...prev];
//         arr.unshift(arr.pop());
//         return arr;
//       });
//     } else if (index === 2) {
//       nextCard();
//     }
//   };

//   useEffect(() => {
//     const timer = setInterval(nextCard, 4000);
//     return () => clearInterval(timer);
//   }, [nextCard]);

//   return (
//     <section className="roadmap-section">
//       <div className="roadmap-header">
//         <div className="roadmap-tag">ROADMAP</div>
//         <h1 className="roadmap-heading">
//           From Real-World Assets to a <br /> Global Web3 Economy
//         </h1>
//       </div>

//       <div className="video-container">
//         <video autoPlay loop muted playsInline className="bg-video">
//           <source src={videoFile} type="video/mp4" />
//         </video>

//         <div className="overlay-content">
//           <div className="cards-wrapper">
//             {phases.map((item, index) => {
//               const isActive = index === 1;
//               return (
//                 <div
//                   key={item.id}
//                   className={`roadmap-card ${isActive ? "active" : "inactive"}`}
//                   onClick={() => handleCardClick(index)}
//                   style={{ backgroundImage: svgCardBg }}
//                 >
//                   <div className="card-inner">
//                     <div className="card-top">
//                       <span className="phase-text">{item.phase}</span>
//                       <span className="month-text">{item.duration}</span>
//                     </div>
//                     <h2 className="card-title">{item.title}</h2>
//                     <ul className="card-list">
//                       {item.items.map((point, i) => (
//                         <li key={i}>{point}</li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Roadmap;





import React, { useState, useEffect, useCallback } from "react";
import videoFile from "../assets/Roadmap/VIDEO.mp4";
import "../Style/S11Roadmap.css";

const BASE_HEIGHT_ACTIVE = 250;
const BASE_HEIGHT_INACTIVE = 280;
const PER_ITEM_HEIGHT = 20;

const Roadmap = () => {
  const [phases, setPhases] = useState([
    {
      id: 3,
      phase: "PHASE 3 ",
      duration: "MONTH 6-9",
      title: "Utility Expansion",
      items: [
        "Tokenized Real Estate Investment (Beta)",
        "NFT Marketplace (Phase 1)",
        "AI Assistant for RWA insights",
        "Governance rollout",
        "CEX listing preparation",
        "Real estate partnerships in multiple regions",
      ],
    },
    {
      id: 1,
      phase: "PHASE 1 ",
      duration: "MONTH 1-3",
      title: "FOUNDATION",
      items: [
        "Finalize tokenomics, smart contracts & audits",
        "Website, whitepaper, branding launch",
        "Start private & strategic rounds",
        "Begin development of Wallet (V1), RWA framework & AI tools",
      ],
    },
    {
      id: 2,
      phase: "PHASE 2 ",
      duration: "MONTH 3-6",
      title: "Presale & Early UTILITIES",
      items: [
        "Presale launch with tiered pricing",
        "Release MGXCOIN Staking (Phase 1)",
        "AI Web3 tools (basic)",
        "Wallet V2 with payment utility",
        "RWA Tokenization (Beta)",
        "Marketing + KOL partnerships",
      ],
    },
    {
      id: 5,
      phase: "PHASE 5 ",
      duration: "MONTH 12-18",
      title: "SCALE & MATURITY",
      items: [
        "Enterprise-grade RWA engine",
        "Expanded real estate offerings",
        "MGXCOIN AI Suite (Advanced)",
        "Full MGXCOIN VERSE App combining all utilities",
        "Premium partnerships + community chapters",
        "Long-term price stability & supply strategy",
      ],
    },
    {
      id: 4,
      phase: "PHASE 4 ",
      duration: "MONTH 9-12",
      title: "ECOSYSTEM GROWTH",
      items: [
        "Wallet V3 with advanced features",
        "Public RWA Marketplace launch",
        "Access Pass NFTs",
        "Mid-tier & top-tier CEX listings",
        "Strong liquidity and revenue model activation",
        "Brand expansion",
      ],
    },
  ]);

  const nextCard = useCallback(() => {
    setPhases((prev) => {
      const arr = [...prev];
      arr.push(arr.shift());
      return arr;
    });
  }, []);

  // 👉 NEW: click inactive card → bring to center
  const handleCardClick = (index) => {
    if (index === 0) {
      // left card → center
      setPhases((prev) => {
        const arr = [...prev];
        arr.unshift(arr.pop());
        return arr;
      });
    }

    if (index === 2) {
      // right card → center
      setPhases((prev) => {
        const arr = [...prev];
        arr.push(arr.shift());
        return arr;
      });
    }
  };

  useEffect(() => {
    const timer = setInterval(nextCard, 4000);
    return () => clearInterval(timer);
  }, [nextCard]);

  const visiblePhases = phases.slice(0, 3);

  return (
    <section className="roadmap-section" id="roadmap">
      <div className="roadmap-header">
        <div className="roadmap-tag">ROADMAP</div>
        <h1 className="roadmap-heading">
          From Real-World Assets to a <br /> Global Web3 Economy
        </h1>
      </div>

      <div className="video-container">
        <video autoPlay loop muted playsInline className="bg-video">
          <source src={videoFile} type="video/mp4" />
        </video>

        <div className="overlay-content">
          <div className="cards-wrapper">
            {visiblePhases.map((item, index) => {
              const isActive = index === 1;
              const svgHeight =
                (isActive ? BASE_HEIGHT_ACTIVE : BASE_HEIGHT_INACTIVE) +
                item.items.length * PER_ITEM_HEIGHT;

              return (
                <div className="card-slot" key={item.id}>
                  <div
                    className={`roadmap-card ${isActive ? "active" : "inactive"}`}
                    onClick={() => handleCardClick(index)}
                  >
                    <svg
                      className="card-svg"
                      viewBox={`0 0 ${isActive ? 400 : 500} ${svgHeight}`}
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <radialGradient
                          id={`bgGradient-${item.id}`}
                          cx="50%"
                          cy="50%"
                          r="50%"
                        >
                          <stop offset="0%" stopColor="#1a1a1a" />
                          <stop offset="100%" stopColor="#050505" />
                        </radialGradient>
                      </defs>

                      {/* Outer frame */}
                      <path
                        d={`
                          M 20,10
                          Q ${isActive ? 200 : 250},22 ${isActive ? 380 : 460},10
                          Q ${isActive ? 390 : 480},10 ${isActive ? 390 : 480},20
                          L ${isActive ? 390 : 480},${svgHeight - 20}
                          Q ${isActive ? 390 : 480},${svgHeight - 10} ${isActive ? 380 : 460},${svgHeight - 10}
                          Q ${isActive ? 200 : 250},${svgHeight - 22} 20,${svgHeight - 10}
                          Q 10,${svgHeight - 10} 10,${svgHeight - 20}
                          L 10,20
                          Q 10,10 20,10
                        `}
                        fill={`url(#bgGradient-${item.id})`}
                        stroke="#d4af37"
                        strokeWidth="2"
                      />

                      {/* Inner border */}
                      {isActive && (
                        <path
                          d={`
                            M 28,18
                            Q 200,28 372,18
                            Q 382,18 382,28
                            L 382,${svgHeight - 28}
                            Q 382,${svgHeight - 18} 372,${svgHeight - 18}
                            Q 200,${svgHeight - 28} 28,${svgHeight - 18}
                            Q 18,${svgHeight - 18} 18,${svgHeight - 28}
                            L 18,28
                            Q 18,18 28,18
                          `}
                          fill="none"
                          stroke="rgba(212,175,55,0.9)"
                          strokeWidth="1.5"
                        />
                      )}

                      <foreignObject
                        x="20"
                        y="14"
                        width={isActive ? "360" : "420"}
                        height={svgHeight - 28}
                      >
                        <div className="card-inner">
                          <div className="card-topest">
                            <div className="card-top">
                              <span className="phase-text">{item.phase}</span>
                              <span className="month-text">{item.duration}</span>
                            </div>
                          </div>

                          <h3 className="card-title">{item.title}</h3>

                          <ul className="card-list">
                            {item.items.map((point, i) => (
                              <li key={i}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      </foreignObject>
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;