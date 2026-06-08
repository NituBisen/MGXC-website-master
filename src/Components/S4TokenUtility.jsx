// import "../style/s4TokenUtility.css";
// import u1 from "../assets/TokenUtility/u1.png"
// import u2 from "../assets/TokenUtility/u2.png"
// import u3 from "../assets/TokenUtility/u3.png"
// import u4 from "../assets/TokenUtility/u4.png"
// import u5 from "../assets/TokenUtility/u5.png"
// import u6 from "../assets/TokenUtility/u6.png"

// const S4TokenUtility = () => {
//   return (
//     <section className="section-token-utility">
//         <div className="inline-block mb-6 px-6 py-2 rounded-full 
//             bg-gradient-to-b from-[#222325] to-[#151515] 
//             border border-[#FFCC66] text-[#FFCC66] 
//             text-xs sm:text-sm tracking-widest uppercase">
//         MOX COIN - Token Utility
//       </div>
//         <h2 className="text-[#FFFFFF] font-semibold leading-tight max-w-2xl mx-auto
//             text-[28px] sm:text-[34px] md:text-[42px] lg:text-[48px] pb-8 md:pb-16">
//             Engineered for Real Utility, Real Value & <span className="text-[#FFFFFFCC]">Real Growth</span>
//         </h2>
//         <div className="utility-details">
//             <div className="utility-grid">
//                 <div className="utility-card">
//                     <img src={u1} alt="" className="uti-img-one" />
//                     <h3 className="uti-heading">Payments</h3>
//                     <p className="uti-sub-head">Fast, low-cost transactions</p>
//                     <p className="uti-para">Use MOX for platform payments, exclusive discounts, and premium features.</p>
//                 </div>
//                 <div className="utility-card">
//                     <img src={u2} alt="" className="uti-img-two" />
//                     <h3 className="uti-heading">RWA Access</h3>
//                     <p className="uti-sub-head">Own real-world assets</p>
//                     <p className="uti-para">Unlock fractional real estate investment and verified on-chain ownership.</p>
//                 </div>
//                 <div className="utility-card">
//                     <img src={u3} alt="" className="uti-img-three" />
//                     <h3 className="uti-heading">Governance</h3>
//                     <p className="uti-sub-head">Community-powered decisions</p>
//                     <p className="uti-para">Vote on proposals and shape the MOXVERSE through DAO governance.</p>
//                 </div>
//                 <div className="utility-card">
//                     <img src={u4} alt="" className="uti-img-four" />
//                     <h3 className="uti-heading">Staking</h3>
//                     <p className="uti-sub-head">Earn passive rewards</p>
//                     <p className="uti-para">Stake MOX to earn high-yield rewards and unlock tier benefits.</p>
//                 </div>
//                 <div className="utility-card">
//                     <img src={u5} alt="" className="uti-img-five" />
//                     <h3 className="uti-heading">NFT Utility</h3>
//                     <p className="uti-sub-head">Own real-world assets</p>
//                     <p className="uti-para">Use MOX to mint, trade, and unlock marketplace utilities.</p>
//                 </div>
//                 <div className="utility-card">
//                     <img src={u6} alt="" className="uti-img-six" />
//                     <h3 className="uti-heading">Exchange</h3>
//                     <p className="uti-sub-head">Swap & trade effortlessly</p>
//                     <p className="uti-para">MOX fuels trading fees, liquidity pools, and seamless swaps.</p>
//                 </div>
//             </div>
//         </div>

//         {/* <div className="marquee-wrapper">
//             <div className="marquee">
//                 <span>Hold MOXCOIN. Secure your future.</span>
//                 <span>Hold MOXCOIN. Secure your future.</span>
//                 <span>Hold MOXCOIN. Secure your future.</span>
//             </div>
//         </div> */}

//     </section>


//   );
// };

// export default S4TokenUtility;

import React from 'react';
import '../Style/S4TokenUtility.css';

// 3D asset images
import u1 from '../assets/TokenUtility/coin-icon 2.png';
import u2 from '../assets/TokenUtility/u2.png';
import u3 from '../assets/TokenUtility/u3.png';
import u4 from '../assets/TokenUtility/u4.png';
import u5 from '../assets/TokenUtility/u5.png';
import u6 from '../assets/TokenUtility/u6.png';

// Background images for each card
import bg1 from '../assets/TokenUtility/frame1.png';
import bg2 from '../assets/TokenUtility/frame2.png';
import bg3 from '../assets/TokenUtility/frame3.png';
import bg4 from '../assets/TokenUtility/frame4.png';
import bg5 from '../assets/TokenUtility/frame5.png';
import bg6 from '../assets/TokenUtility/frame6.png';

const cardData = [
  { id: 1, title: "Payments", subtitle: "Fast, low-cost transactions", desc: "Use MGX for platform payments, exclusive discounts, and premium features.", asset: u1, bgImage: bg1 },
  { id: 2, title: "RWA Access", subtitle: "Own real-world assets", desc: "Unlock fractional real estate investment and verified on-chain ownership.", asset: u2, bgImage: bg2 },
  { id: 3, title: "Governance", subtitle: "Community-powered decisions", desc: "Vote on proposals and shape the MGXVERSE through DAO governance.", asset: u3, bgImage: bg3 },
  { id: 4, title: "Staking", subtitle: "Earn passive rewards", desc: "Stake MGX to earn high-yield rewards and unlock tier benefits.", asset: u4, bgImage: bg4 },
  { id: 5, title: "NFT Utility", subtitle: "Own real-world assets", desc: "Use MGX to mint, trade, and unlock marketplace utilities.", asset: u5, bgImage: bg5 },
  { id: 6, title: "Exchange", subtitle: "Swap & trade effortlessly", desc: "MGX fuels trading fees, liquidity pools, and seamless swaps.", asset: u6, bgImage: bg6 }
];

const TokenUtility = () => {
  return (
    <section className="mox-section" id='utility'>
      <div className="mox-container">
        <div className="mox-badge">MGX COIN — TOKEN UTILITY</div>
        <h1 className="mox-main-title">
          Engineered for Real Utility, Real <br />
          Value & <span className="mox-gray">Real Growth</span>
        </h1>

        <div className="mox-card-grid">
          {cardData.map((card) => (
            <div className="mox-card-wrapper" key={card.id}>
              <div
                className="mox-base-card"
                style={{ backgroundImage: `url(${card.bgImage})` }}
              >
                <div className="mox-text-content">
                  <h3 className="mox-card-title">{card.title}</h3>
                  <p className="mox-card-subtitle">{card.subtitle}</p>
                  <p className="mox-card-desc">{card.desc}</p>
                </div>

                {/* 3D Asset Image */}
                <div className="mox-asset-container">
                  <img src={card.asset} alt={card.title} className="mox-3d-image" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

<div className="mox-marquee-wrapper">
  <div className="mox-marquee">
    <span>Hold MGXCOIN. Secure your future. </span>
    <span>Hold MGXCOIN. Secure your future. </span>
    <span>Hold MGXCOIN. Secure your future. </span>
  </div>
</div>

    </section>
  );
};

export default TokenUtility;
